from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class DialogRequest(BaseModel):
    message: str
    conversation_id: str = None

class DialogResponse(BaseModel):
    response: str
    conversation_id: str

@router.post("/dialog", response_model=DialogResponse)
async def process_dialog(request: DialogRequest):
    # TODO: Integrate AI/LLM here
    # For now, simple echo response
    response_text = f"Echo: {request.message}"

    return DialogResponse(
        response=response_text,
        conversation_id=request.conversation_id or "new-conversation"
    )
