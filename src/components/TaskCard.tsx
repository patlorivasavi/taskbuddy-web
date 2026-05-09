import { format, isPast, isToday } from "date-fns";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import type { Task } from "@/lib/tasks";
import { STATUS_LABEL } from "@/lib/tasks";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const statusStyles: Record<Task["status"], string> = {
  pending: "bg-muted text-muted-foreground",
  in_progress: "bg-warning/15 text-warning-foreground border border-warning/40",
  completed: "bg-success/15 text-success-foreground border border-success/40",
};

const priorityDot: Record<Task["priority"], string> = {
  low: "bg-chart-2",
  medium: "bg-accent",
  high: "bg-destructive",
};

interface Props {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (t: Task) => void;
  onStatusChange: (t: Task, status: Task["status"]) => void;
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  const due = task.due_date ? new Date(task.due_date) : null;
  const overdue = due && isPast(due) && !isToday(due) && task.status !== "completed";

  return (
    <div className={cn(
      "group rounded-2xl border border-border bg-card p-5 transition hover:shadow-lg hover:-translate-y-0.5",
      task.status === "completed" && "opacity-70"
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={cn("h-2 w-2 rounded-full", priorityDot[task.priority])} />
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
              {task.priority}
            </span>
          </div>
          <h3 className={cn("mt-2 font-display text-lg font-semibold leading-snug break-words",
            task.status === "completed" && "line-through")}>
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{task.description}</p>
          )}
        </div>
        <div className="flex shrink-0 gap-1 opacity-0 group-hover:opacity-100 transition">
          <Button size="icon" variant="ghost" onClick={() => onEdit(task)} aria-label="Edit">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={() => onDelete(task)} aria-label="Delete">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Select value={task.status} onValueChange={(v) => onStatusChange(task, v as Task["status"])}>
          <SelectTrigger className={cn("h-8 w-auto rounded-full border-0 px-3 text-xs font-medium", statusStyles[task.status])}>
            <SelectValue>{STATUS_LABEL[task.status]}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        {due && (
          <div className={cn("flex items-center gap-1 text-xs",
            overdue ? "text-destructive font-medium" : "text-muted-foreground")}>
            <CalendarDays className="h-3.5 w-3.5" />
            {format(due, "MMM d")}
          </div>
        )}
      </div>
    </div>
  );
}
