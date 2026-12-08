
from backend.app.db.database import Base, engine

# Import all models so SQLAlchemy registers their tables
from backend.app.models import (
    User,
    StudentProject,
    FundingScheme,
    EligibilityCriteria,
    EligibilityAssessment,
)

# Create all registered database tables
Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")

for table in Base.metadata.sorted_tables:
    print("Created table:", table.name)
