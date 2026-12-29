from unittest import TestCase
from unittest.mock import AsyncMock

from fastapi.testclient import TestClient

from .demo import EXAMPLE, app as demo
from .ec import Statement, app, create_app

URL = "/api/ec/lookup"
QUERY = EXAMPLE.model_dump()


class LookupTests(TestCase):
    def setUp(self):
        self.provider = AsyncMock()
        self.provider.authorize.return_value = True
        self.client = TestClient(create_app(self.provider))

    def test_default_is_off(self):
        client = TestClient(app)
        self.assertEqual(client.get("/api/ec/status").json(), {"mode": "unavailable"})
        response = client.post(URL, json=QUERY)
        self.assertEqual(response.status_code, 503)
        self.assertIn("no-store", response.headers["cache-control"])

    def test_demo_only_accepts_the_example(self):
        client = TestClient(demo)
        example = client.get("/api/ec/status").json()
        self.assertEqual(example, {"mode": "example", "search": QUERY})
        response = client.post(URL, json=QUERY)
        self.assertEqual(response.json()["search"]["documentNumber"], "0012")
        self.assertEqual(len(response.json()["entries"]), 2)
        self.assertIn("no-store", response.headers["cache-control"])
        self.assertEqual(client.post(URL, json={**QUERY, "sro": "Other"}).status_code, 403)

    def test_reject_bad_input_without_echo(self):
        for change in [
            {"fromDate": "2022-02-30"}, {"toDate": "2019-12-31"},
            {"registrationYear": "9999"}, {"documentNumber": 12}, {"sro": "   "},
            {"password": "never-echo"}, {"documentNumber": "never-echo"},
        ]:
            response = self.client.post(URL, json={**QUERY, **change})
            self.assertEqual(response.status_code, 422)
            self.assertEqual(response.json(), {"error": "invalid_search"})
        self.provider.authorize.assert_not_awaited()

    def test_no_request_without_access(self):
        self.provider.authorize.return_value = False
        self.assertEqual(self.client.post(URL, json=QUERY).status_code, 403)
        self.provider.lookup.assert_not_awaited()

    def test_reject_cross_site(self):
        response = self.client.post(URL, json=QUERY, headers={"Sec-Fetch-Site": "cross-site"})
        self.assertEqual(response.status_code, 403)
        self.provider.lookup.assert_not_awaited()

    def test_distinguish_empty_from_failed_and_mismatched_searches(self):
        self.provider.lookup.return_value = Statement(
            search=EXAMPLE, complete=True, outcome="no_matches", entries=[],
        )
        self.assertEqual(self.client.post(URL, json=QUERY).json()["outcome"], "no_matches")
        self.assertEqual(self.client.post(URL, json={**QUERY, "sro": "Other"}).status_code, 502)
        for failure, status in [(TimeoutError(), 504), (RuntimeError("private"), 502)]:
            self.provider.lookup.side_effect = failure
            response = self.client.post(URL, json=QUERY)
            self.assertEqual(response.status_code, status)
            self.assertNotIn("private", response.text)

    def test_reject_partial_and_ambiguous_results(self):
        for complete, outcome in [(False, "no_matches"), (True, "found")]:
            with self.assertRaises(ValueError):
                Statement(search=EXAMPLE, complete=complete, outcome=outcome, entries=[])
