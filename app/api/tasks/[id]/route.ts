import { NextResponse } from "next/server";
import { tasks } from "@/lib/tasks";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function parseTaskId(id: string): number | null {
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const taskId = Number(id);

  if (!Number.isInteger(taskId) || taskId <= 0) {
    return null;
  }

  return taskId;
}

export async function GET(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const taskId = parseTaskId(id);

    if (taskId === null) {
      return NextResponse.json(
        {
          error: "Invalid task ID",
        },
        {
          status: 400,
        }
      );
    }

    const task = tasks.find((task) => task.id === taskId);

    if (!task) {
      return NextResponse.json(
        {
          error: "Task not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(
      {
        data: task,
      },
      {
        status: 200,
      }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Failed to retrieve task",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const taskId = parseTaskId(id);

    if (taskId === null) {
      return NextResponse.json(
        {
          error: "Invalid task ID",
        },
        {
          status: 400,
        }
      );
    }

    const task = tasks.find((task) => task.id === taskId);

    if (!task) {
      return NextResponse.json(
        {
          error: "Task not found",
        },
        {
          status: 404,
        }
      );
    }

    const body = await request.json();
    const { title, completed } = body;

    if (title === undefined && completed === undefined) {
      return NextResponse.json(
        {
          error: "Provide a title, completed status, or both",
        },
        {
          status: 400,
        }
      );
    }

    if (
      title !== undefined &&
      (typeof title !== "string" || title.trim() === "")
    ) {
      return NextResponse.json(
        {
          error: "Title must be a non-empty string",
        },
        {
          status: 400,
        }
      );
    }

    if (completed !== undefined && typeof completed !== "boolean") {
      return NextResponse.json(
        {
          error: "Completed must be a boolean",
        },
        {
          status: 400,
        }
      );
    }

    if (title !== undefined) {
      task.title = title.trim();
    }

    if (completed !== undefined) {
      task.completed = completed;
    }

    return NextResponse.json(
      {
        data: task,
      },
      {
        status: 200,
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

export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const taskId = parseTaskId(id);

    if (taskId === null) {
      return NextResponse.json(
        {
          error: "Invalid task ID",
        },
        {
          status: 400,
        }
      );
    }

    const taskIndex = tasks.findIndex((task) => task.id === taskId);

    if (taskIndex === -1) {
      return NextResponse.json(
        {
          error: "Task not found",
        },
        {
          status: 404,
        }
      );
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    return NextResponse.json(
      {
        data: deletedTask,
      },
      {
        status: 200,
      }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Failed to delete task",
      },
      {
        status: 500,
      }
    );
  }
}