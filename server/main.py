from pydantic import BaseModel
from fastapi import FastAPI, Form, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class User(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str
    age: int
    mobileNumber: str
    profilePic: str


def check_connection():
    try:
        client = MongoClient(
            "mongodb+srv://tejaswinikunchala9_db_user:pythonbatch@pythonbatch.xqpa90j.mongodb.net/?appName=pythonbatch"
        )
        db = client["intro_to_post"]
        collection = db["postUsers"]
        print("Connected to MongoDB successfully!")
        return collection

    except Exception as e:
        print("Unable to connect to MongoDB:", e)
        return None


@app.post("/signupURL")
def signup_url(
    firstName: str = Form(...),
    lastName: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    mobileNumber: str = Form(...),
    age: str = Form(...),
    profilePic: UploadFile = File(...)
):

    users = check_connection()

    if users is None:
        return {"status": "error", "message": "Unable to connect to database"}

    data = {
        "firstName": firstName,
        "lastName": lastName,
        "email": email,
        "password": password,
        "mobileNumber": mobileNumber,
        "age": int(age),
        "profilePic": profilePic.filename
    }

    users.insert_one(data)

    print(data)

    return {
        "status": "success",
        "message": "User signed up successfully (FormData)"
    }
    
    
@app.post("/signupFormData")
def signupFD(
    firstName: str = Form(...),
    lastName: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    mobileNumber: str = Form(...),
    age: str = Form(...),
    profilePic: UploadFile = File(...)
):
    users = check_connection()

    if users is None:
        return {"status": "error", "message": "Unable to connect to database"}
   
    file_path = os.path.join("uploads", profilePic.filename)
    with open(file_path, "wb") as f:
        f.write(profilePic.file.read())
    data={
        "firstName": firstName,
        "lastName": lastName,
        "email": email,
        "password": password,
        "mobileNumber": mobileNumber,
        "age": int(age),
        "profilePic": file_path
    }
    users.insert_one(data)
    print(data)
    return {
        "status": "success",
        "message": "User signed up successfully (FormData)"
    }

   
    
 


@app.post("/signup")
def signup_json(user: User):

    users = check_connection()

    if users is None:
        return {"status": "error", "message": "Unable to connect to database"}

    data = user.model_dump()

    users.insert_one(data)

    print(data)

    return {
        "status": "success",
        "message": "User signed up successfully (JSON)"
    }