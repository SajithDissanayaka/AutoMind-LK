from uuid import UUID

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from fastapi import HTTPException

from app.models.vehicle import Vehicle
from app.schemas.vehicle import VehicleCreate, VehicleUpdate
from sqlalchemy import select, func, or_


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


def get_vehicles(
    db: Session,
    owner_id: UUID,
    page: int = 1,
    page_size: int = 10,
    search: str | None = None
):

    filters = [
        Vehicle.owner_id == owner_id,
        Vehicle.is_active.is_(True)
    ]

    if search:

        search_term = search.strip()

        if search_term:

            filters.append(
                or_(
                    Vehicle.brand.icontains(
                        search_term, autoescape=True
                    ),

                    Vehicle.model.icontains(
                        search_term, autoescape=True
                    ),

                    Vehicle.registration_number.icontains(
                        search_term, autoescape=True
                    )
                )
            )

    total = db.scalar(
        select(func.count())
        .select_from(Vehicle)
        .where(*filters)
    ) or 0

    offset = (page - 1) * page_size

    statement = (
        select(Vehicle)
        .where(*filters)
        .order_by(
            Vehicle.created_at.desc(),
            Vehicle.id.desc()
        )
        .offset(offset)
        .limit(page_size)
    )

    vehicles = db.scalars(statement).all()

    return {
        "items": vehicles,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": (
            total + page_size - 1
        ) // page_size
    }

def get_vehicle_by_id(
    db: Session,
    vehicle_id: UUID,
    owner_id: UUID
) -> Vehicle:

    statement = select(Vehicle).where(

        Vehicle.id == vehicle_id,

        Vehicle.owner_id == owner_id,

        Vehicle.is_active.is_(True)

    )

    vehicle = db.scalars(
        statement
    ).first()

    if vehicle is None:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    return vehicle

def update_vehicle(
    db: Session,
    vehicle_id: UUID,
    owner_id: UUID,
    vehicle_data: VehicleUpdate
) -> Vehicle:

    statement = (
        select(Vehicle)
        .where(
            Vehicle.id == vehicle_id,
            Vehicle.owner_id == owner_id,
            Vehicle.is_active.is_(True)
        )
        .with_for_update()
    )

    vehicle = db.scalars(statement).first()

    if vehicle is None:

        raise HTTPException(
            status_code=404,
            detail="Vehicle not found"
        )

    update_data = vehicle_data.model_dump(
        exclude_unset=True,
        mode="json"
    )

    if not update_data:

        raise HTTPException(
            status_code=400,
            detail="No fields provided for update"
        )

    for field, value in update_data.items():

        setattr(vehicle, field, value)

    try:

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