"""Internal EC contract. No government endpoint or authentication scheme is assumed."""

import asyncio
from datetime import date, datetime
from typing import Annotated, Literal, Protocol
from zoneinfo import ZoneInfo

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, StringConstraints, model_validator

Text = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=500)]
IsoDate = Annotated[str, StringConstraints(pattern=r"^\d{4}-\d{2}-\d{2}$")]


class Record(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True, frozen=True, revalidate_instances="always")


class Search(Record):
    documentNumber: str = Field(pattern=r"^[0-9]{1,24}$")
    registrationYear: str = Field(pattern=r"^[1-9][0-9]{3}$")
    sro: Text = Field(max_length=120)
    fromDate: IsoDate
    toDate: IsoDate

    @model_validator(mode="after")
    def validate_period(self):
        today = datetime.now(ZoneInfo("Asia/Kolkata")).date()
        if not date.fromisoformat(self.fromDate) <= date.fromisoformat(self.toDate) <= today:
            raise ValueError("Invalid period")
        if int(self.registrationYear) > today.year:
            raise ValueError("Invalid year")
        return self


class Entry(Record):
    reference: Text
    property: Text
    registeredOn: IsoDate
    deed: Text
    executants: list[Text] = Field(default_factory=list)
    claimants: list[Text] = Field(default_factory=list)


class Statement(Record):
    search: Search
    complete: Literal[True]
    outcome: Literal["found", "no_matches"]
    entries: list[Entry]

    @model_validator(mode="after")
    def check_entries(self):
        if (self.outcome == "found") != bool(self.entries):
            raise ValueError("Inconsistent outcome")
        for entry in self.entries:
            date.fromisoformat(entry.registeredOn)
            if not self.search.fromDate <= entry.registeredOn <= self.search.toDate:
                raise ValueError("Entry outside search period")
        return self


class Provider(Protocol):
    """Implement on approval. Bind the caller to the exact search before retrieval."""

    async def authorize(self, request: Request, search: Search) -> bool: ...
    async def lookup(self, request: Request, search: Search) -> Statement: ...


def error(status: int, code: str):
    return JSONResponse({"error": code}, status_code=status)


def create_app(provider: Provider | None = None, *, example: Search | None = None):
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)

    @app.middleware("http")
    async def private_response(request: Request, call_next):
        response = await call_next(request)
        response.headers["Cache-Control"] = "private, no-store"
        return response

    @app.exception_handler(RequestValidationError)
    async def invalid_query(request: Request, exc: RequestValidationError):
        # Default validation errors can contain submitted data.
        return error(422, "invalid_search")

    @app.get("/api/ec/status")
    async def status():
        if provider is None:
            return {"mode": "unavailable"}
        if example:
            return {"mode": "example", "search": example}
        return {"mode": "enabled"}

    @app.post("/api/ec/lookup")
    async def lookup(request: Request, search: Search):
        if provider is None:
            return error(503, "access_pending")
        if request.headers.get("sec-fetch-site", "same-origin") != "same-origin":
            return error(403, "access_denied")
        try:
            async with asyncio.timeout(10):
                if await provider.authorize(request, search) is not True:
                    return error(403, "access_denied")
                result = Statement.model_validate(await provider.lookup(request, search))
                if result.search != search:
                    return error(502, "invalid_response")
                return result
        except TimeoutError:
            return error(504, "timeout")
        except Exception:
            # Never expose provider exceptions or personal information to the caller.
            return error(502, "provider_error")

    return app


# No configuration flag or browser input can activate an unapproved provider.
app = create_app()
