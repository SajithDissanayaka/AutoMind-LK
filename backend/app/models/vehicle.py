import uuid

from datetime import datetime

from sqlalchemy import (
    String,
    Integer,
    Boolean,
    DateTime,
    ForeignKey,
    text
)

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)

from app.core.base import Base


class Vehicle(Base):

    __tablename__ = "vehicles"

    __table_args__ = {
        "schema": "public"
    }

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        server_default=text("gen_random_uuid()")
    )

    owner_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey(
            "public.profiles.id",
            ondelete="RESTRICT"
        ),
        nullable=False
    )

    brand: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    model: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    manufacture_year: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    registration_number: Mapped[str | None] = mapped_column(
        String(30),
        nullable=True
    )

    vehicle_type: Mapped[str] = mapped_column(
        String(30),
        nullable=False
    )

    fuel_type: Mapped[str] = mapped_column(
        String(30),
        nullable=False
    )

    transmission: Mapped[str] = mapped_column(
        String(30),
        nullable=False
    )

    engine_capacity_cc: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True
    )

    mileage_km: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        server_default=text("0")
    )

    color: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True
    )

    condition: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        server_default=text("'used'")
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        server_default=text("true")
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=text("now()")
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=text("now()")
    )

    owner = relationship(
        "Profile",
        back_populates="vehicles"
    )