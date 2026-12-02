from uuid import UUID

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from fastapi import HTTPException

from app.models.vehicle import Vehicle
from app.schemas.vehicle import VehicleCreate


def create_vehicle(
    db: Session,
    vehicle_data: VehicleCreate,
    owner_id: UUID
) -> Vehicle:

    vehicle = Vehicle(
        **vehicle_data.model_dump(mode="json"),
        owner_id=owner_id
    )

    try:

        db.add(vehicle)

        db.commit()

    except IntegrityError as exc:

        db.rollback()

        constraint_name = getattr(
            getattr(exc.orig, "diag", None),
            "constraint_name",
            None
        )

        if constraint_name == "uq_vehicle_owner_registration":

            raise HTTPException(
                status_code=409,
                detail="A vehicle with this registration number already exists"
            ) from exc

        raise HTTPException(
            status_code=400,
            detail="Vehicle data violates database constraints"
        ) from exc

    db.refresh(vehicle)

    return vehicle