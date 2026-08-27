import { NextResponse } from "next/server";
import { getNextTaskId, tasks } from "@/lib/tasks";

export async function GET() {
  try {
    return NextResponse.json(
      {
        data: tasks,
      },
      {
        status: 200,
      }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Failed to retrieve tasks",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title } = body;

    if (typeof title !== "string" || title.trim() === "") {
      return NextResponse.json(
        {
          error: "Title is required",
        },
        {
          status: 400,
        }
      );
    }

    const newTask = {
      id: getNextTaskId(),
      title: title.trim(),
      completed: false,
    };

    tasks.push(newTask);

    return NextResponse.json(
      {
        data: newTask,
      },
      {
        status: 201,
      }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Invalid JSON body",
      },
      {
        status: 400,
      }
    );
  }
}