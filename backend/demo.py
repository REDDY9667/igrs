"""Loopback development demo. Only a single fictional search is supported."""
from fastapi import Request

from .ec import Entry, Search, Statement, create_app

EXAMPLE = Search(
    documentNumber="0012", registrationYear="2021", sro="Example SRO",
    fromDate="2020-01-01", toDate="2024-12-31",
)


class ExampleProvider:
    async def authorize(self, request: Request, search: Search):
        return search == EXAMPLE

    async def lookup(self, request: Request, search: Search):
        return Statement(
            search=EXAMPLE, complete=True, outcome="found",
            entries=[
                Entry(
                    property="Plot 42, Example Village", reference="0012/2021",
                    registeredOn="2021-02-11", deed="Sale",
                    executants=["Example A"], claimants=["Example B"],
                ),
                Entry(
                    property="Plot 42, Example Village", reference="0034/2023",
                    registeredOn="2023-08-07", deed="Mortgage",
                    executants=["Example B"], claimants=["Example Bank"],
                ),
            ],
        )


app = create_app(ExampleProvider(), example=EXAMPLE)
