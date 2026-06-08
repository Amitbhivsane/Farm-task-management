from fastapi import APIRouter
from bson import ObjectId
from models.Task import Task as TaskModel, tranformTask
from config.db import db as Mongo_db

route = APIRouter(prefix="/api/v1", tags=["Task"])

taskCollection = Mongo_db["task"]


@route.post("/create")
async def addTask(data: TaskModel):
    doc = await taskCollection.insert_one(data.dict())

    task = await taskCollection.find_one(
        {"_id": doc.inserted_id}
    )

    return tranformTask(task)


@route.get("/getall")
async def getAllTask():
    docs = taskCollection.find({})

    tasks = []

    async for task in docs:
        tasks.append(tranformTask(task))

    return tasks


@route.put("/update/{id}")
async def updateTask(id: str, data: TaskModel):
    await taskCollection.update_one(
        {"_id": ObjectId(id)},
        {"$set": data.dict()}
    )

    updatedTask = await taskCollection.find_one(
        {"_id": ObjectId(id)}
    )

    return tranformTask(updatedTask)


@route.delete("/delete/{id}")
async def deleteTask(id: str):
    await taskCollection.delete_one(
        {"_id": ObjectId(id)}
    )

    return {
        "success": True,
        "message": "Task Deleted Successfully"
    }