from datetime import datetime, date
from enum import Enum
from uuid import UUID

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
    model_validator
)


class VehicleType(str, Enum):

    CAR = "car"
    SUV = "suv"
    VAN = "van"
    TRUCK = "truck"
    MOTORCYCLE = "motorcycle"
    PICKUP = "pickup"
    OTHER = "other"


class FuelType(str, Enum):

    PETROL = "petrol"
    DIESEL = "diesel"
    HYBRID = "hybrid"
    ELECTRIC = "electric"
    PLUG_IN_HYBRID = "plug_in_hybrid"
    OTHER = "other"


class TransmissionType(str, Enum):

    MANUAL = "manual"
    AUTOMATIC = "automatic"
    CVT = "cvt"
    OTHER = "other"


class VehicleCondition(str, Enum):

    BRAND_NEW = "brand_new"
    USED = "used"
    RECONDITIONED = "reconditioned"

class VehicleBase(BaseModel):

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )

    brand: str = Field(
        min_length=1,
        max_length=100
    )

    model: str = Field(
        min_length=1,
        max_length=100
    )

    manufacture_year: int = Field(
        ge=1886,
        le=2100
    )

    registration_number: str | None = Field(
        default=None,
        max_length=30
    )

    vehicle_type: VehicleType

    fuel_type: FuelType

    transmission: TransmissionType

    engine_capacity_cc: int | None = Field(
        default=None,
        gt=0,
        le=2147483647
    )

    mileage_km: int = Field(
        default=0,
        ge=0,
        le=2147483647
    )

    color: str | None = Field(
        default=None,
        max_length=50
    )

    condition: VehicleCondition = VehicleCondition.USED


    @field_validator("manufacture_year")
    @classmethod
    def validate_year(cls, value):

        if value > date.today().year + 1:

            raise ValueError(
                "Invalid manufacture year"
            )

        return value


    @field_validator("registration_number")
    @classmethod
    def normalize_registration(cls, value):

        if value is None:
            return None

        value = value.strip().upper()

        return value or None

class VehicleCreate(VehicleBase):

    pass

class VehicleUpdate(BaseModel):

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )

    brand: str | None = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    model: str | None = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    manufacture_year: int | None = Field(
        default=None,
        ge=1886,
        le=2100
    )

    registration_number: str | None = Field(
        default=None,
        max_length=30
    )

    vehicle_type: VehicleType | None = None

    fuel_type: FuelType | None = None

    transmission: TransmissionType | None = None

    engine_capacity_cc: int | None = Field(
        default=None,
        gt=0,
        le=2147483647
    )

    mileage_km: int | None = Field(
        default=None,
        ge=0,
        le=2147483647
    )

    color: str | None = Field(
        default=None,
        max_length=50
    )

    condition: VehicleCondition | None = None


    @field_validator("manufacture_year")
    @classmethod
    def validate_year(cls, value):

        if value is not None:

            if value > date.today().year + 1:

                raise ValueError(
                    "Invalid manufacture year"
                )

        return value


    @field_validator("registration_number")
    @classmethod
    def normalize_registration(cls, value):

        if value is None:
            return None

        return value.strip().upper() or None


    @model_validator(mode="after")
    def validate_update(self):

        required_fields = {
            "brand",
            "model",
            "manufacture_year",
            "vehicle_type",
            "fuel_type",
            "transmission",
            "mileage_km",
            "condition"
        }

        for field in required_fields:

            if field in self.model_fields_set:

                if getattr(self, field) is None:

                    raise ValueError(
                        f"{field} cannot be null"
                    )

        return self

class VehicleResponse(VehicleBase):

    model_config = ConfigDict(
        from_attributes=True,
        extra="ignore"
    )

    id: UUID

    owner_id: UUID

    is_active: bool

    created_at: datetime

    updated_at: datetime

class VehicleListResponse(BaseModel):

    items: list[VehicleResponse]

    total: int

    page: int

    page_size: int

    total_pages: int