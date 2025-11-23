from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class LoanInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    loan_type: str
    amount: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class LoanInquiryCreate(BaseModel):
    name: str
    email: str
    phone: str
    loan_type: str
    amount: str

class PartnerInquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    business_type: str
    location: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PartnerInquiryCreate(BaseModel):
    name: str
    email: str
    phone: str
    business_type: str
    location: str

# Routes
@api_router.get("/")
async def root():
    return {"message": "BHPL Loan Consultancy API"}

@api_router.post("/loan-inquiry", response_model=LoanInquiry)
async def create_loan_inquiry(input: LoanInquiryCreate):
    inquiry_dict = input.model_dump()
    inquiry_obj = LoanInquiry(**inquiry_dict)
    
    doc = inquiry_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    _ = await db.loan_inquiries.insert_one(doc)
    return inquiry_obj

@api_router.post("/partner-inquiry", response_model=PartnerInquiry)
async def create_partner_inquiry(input: PartnerInquiryCreate):
    inquiry_dict = input.model_dump()
    inquiry_obj = PartnerInquiry(**inquiry_dict)
    
    doc = inquiry_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    _ = await db.partner_inquiries.insert_one(doc)
    return inquiry_obj

@api_router.get("/stats")
async def get_stats():
    # Mock statistics for now
    return {
        "loans_disbursed": "500+ Crores",
        "franchisees": "150+",
        "customers_served": "10,000+",
        "cities": "50+"
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()