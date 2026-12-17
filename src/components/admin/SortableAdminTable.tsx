"use client";

import {
  useState,
  useTransition,
  type DragEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "cn";
import {
  GripVerticalIcon,
  LoaderCircleIcon,
  RotateCcwIcon,
  SaveIcon,
} from "lucide-react";

import { Button } from "@/components/admin/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/admin/ui/table";

export type SortableAdminRow = {
  id: number;
  label: string;
  cells: ReactNode[];
};

export type ReorderResult =
  | { status: "success" }
  | { status: "error"; message: string };

type SortableAdminTableProps = {
  rows: SortableAdminRow[];
  headers: string[];
  itemNoun: string;
  onSaveOrder: (ids: number[]) => Promise<ReorderResult>;
};

type DropTarget = {
  id: number;
  position: "before" | "after";
};

function parseIds(signature: string): number[] {
  return signature
    ? signature
        .split(",")
        .map((value) => Number.parseInt(value, 10))
        .filter((value) => Number.isSafeInteger(value) && value > 0)
    : [];
}

export default function SortableAdminTable({
  rows,
  headers,
  itemNoun,
  onSaveOrder,
}: SortableAdminTableProps) {
  const serverSignature = rows.map((row) => row.id).join(",");
  const [order, setOrder] = useState<number[]>(() => parseIds(serverSignature));
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null);
  const [savedSignature, setSavedSignature] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const rowsById = new Map(rows.map((row) => [row.id, row]));
  const validOrder = order.filter((id) => rowsById.has(id));
  const validIds = new Set(validOrder);
  const effectiveOrder = [
    ...validOrder,
    ...rows.map((row) => row.id).filter((id) => !validIds.has(id)),
  ];
  const orderedRows = effectiveOrder
    .map((id) => rowsById.get(id))
    .filter((row): row is SortableAdminRow => row !== undefined);

  const orderSignature = effectiveOrder.join(",");
  const dirty = orderSignature !== serverSignature;
  const showSaved =
    !isPending &&
    !dirty &&
    savedSignature !== null &&
    savedSignature === serverSignature;

  function clearFeedback() {
    setSavedSignature(null);
    setError(null);
  }

  function moveRow(
    sourceId: number,
    targetId: number,
    position: DropTarget["position"],
  ) {
    if (sourceId === targetId) return;
    if (
      !effectiveOrder.includes(sourceId) ||
      !effectiveOrder.includes(targetId)
    ) {
      return;
    }

    const next = effectiveOrder.filter((id) => id !== sourceId);
    const targetIndex = next.indexOf(targetId);
    if (targetIndex === -1) return;
    next.splice(
      position === "before" ? targetIndex : targetIndex + 1,
      0,
      sourceId,
    );
    setOrder(next);
    clearFeedback();
  }

  function handleDragStart(event: DragEvent<HTMLButtonElement>, id: number) {
    if (isPending) {
      event.preventDefault();
      return;
    }

    const row = event.currentTarget.closest<HTMLElement>("[data-sortable-row]");
    if (row) {
      event.dataTransfer.setDragImage(row, 24, 24);
    }
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(id));
    setDraggingId(id);
    setDropTarget(null);
  }

  function handleDragOver(
    event: DragEvent<HTMLTableRowElement>,
    targetId: number,
  ) {
    if (draggingId === null || draggingId === targetId) return;

    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    const rect = event.currentTarget.getBoundingClientRect();
    const position =
      event.clientY < rect.top + rect.height / 2 ? "before" : "after";

    setDropTarget((current) =>
      current && current.id === targetId && current.position === position
        ? current
        : { id: targetId, position },
    );
  }

  function handleDragLeave(
    event: DragEvent<HTMLTableRowElement>,
    targetId: number,
  ) {
    const related = event.relatedTarget as Node | null;
    if (related && event.currentTarget.contains(related)) return;

    setDropTarget((current) =>
      current && current.id === targetId ? null : current,
    );
  }

  function handleDrop(event: DragEvent<HTMLTableRowElement>, targetId: number) {
    if (draggingId === null) return;

    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    const position =
      event.clientY < rect.top + rect.height / 2 ? "before" : "after";
    moveRow(draggingId, targetId, position);
    setDraggingId(null);
    setDropTarget(null);
  }

  function handleDragEnd() {
    setDraggingId(null);
    setDropTarget(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: number) {
    if (isPending) return;
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;

    event.preventDefault();
    const direction = event.key === "ArrowUp" ? -1 : 1;
    const fromIndex = effectiveOrder.indexOf(id);
    const toIndex = fromIndex + direction;
    if (fromIndex === -1 || toIndex < 0 || toIndex >= effectiveOrder.length) {
      return;
    }

    const next = [...effectiveOrder];
    [next[fromIndex], next[toIndex]] = [next[toIndex], next[fromIndex]];
    setOrder(next);
    clearFeedback();
  }

  function handleReset() {
    setOrder(parseIds(serverSignature));
    setDraggingId(null);
    setDropTarget(null);
    clearFeedback();
  }

  function handleSave() {
    if (!dirty || isPending) return;

    const ids = [...effectiveOrder];
    const signature = ids.join(",");
    setError(null);

    startTransition(async () => {
      try {
        const result = await onSaveOrder(ids);
        if (result.status === "success") {
          setSavedSignature(signature);
        } else {
          setSavedSignature(null);
          setError(result.message);
        }
      } catch {
        setSavedSignature(null);
        setError(
          "Could not save the new order. Check your connection and try again.",
        );
      }
    });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Drag rows by the handle, or focus a handle and press Arrow Up / Arrow
          Down, to change the order shown on the public site.
        </p>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {isPending ? (
            <p role="status" className="text-xs text-muted-foreground">
              Saving order...
            </p>
          ) : error ? (
            <p role="alert" className="text-xs font-medium text-destructive">
              {error}
            </p>
          ) : showSaved ? (
            <p
              role="status"
              className="text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              Order saved.
            </p>
          ) : dirty ? (
            <p className="text-xs text-muted-foreground">
              Unsaved order changes.
            </p>
          ) : null}
          {dirty && !isPending ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleReset}
            >
              <RotateCcwIcon />
              Reset
            </Button>
          ) : null}
          <Button
            type="button"
            size="sm"
            onClick={handleSave}
            disabled={!dirty || isPending}
          >
            {isPending ? (
              <LoaderCircleIcon className="animate-spin" />
            ) : (
              <SaveIcon />
            )}
            {isPending ? "Saving..." : "Save order"}
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <span className="sr-only">Reorder</span>
            </TableHead>
            {headers.map((header, index) => (
              <TableHead
                key={header}
                className={
                  index === headers.length - 1 ? "text-right" : undefined
                }
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderedRows.map((row) => {
            const isDragging = draggingId === row.id;
            const dropPosition =
              dropTarget?.id === row.id ? dropTarget.position : null;

            return (
              <TableRow
                key={row.id}
                data-sortable-row
                onDragOver={(event) => handleDragOver(event, row.id)}
                onDragLeave={(event) => handleDragLeave(event, row.id)}
                onDrop={(event) => handleDrop(event, row.id)}
                className={cn(
                  isDragging && "opacity-45",
                  dropPosition === "before" &&
                    "[&>td]:shadow-[inset_0_2px_0_0_var(--color-primary)]",
                  dropPosition === "after" &&
                    "[&>td]:shadow-[inset_0_-2px_0_0_var(--color-primary)]",
                )}
              >
                <TableCell className="w-10 pr-0">
                  <button
                    type="button"
                    draggable={!isPending}
                    disabled={isPending}
                    onDragStart={(event) => handleDragStart(event, row.id)}
                    onDragEnd={handleDragEnd}
                    onKeyDown={(event) => handleKeyDown(event, row.id)}
                    aria-label={`Reorder ${itemNoun} “${row.label}”. Drag the handle, or press Arrow Up or Arrow Down.`}
                    title="Drag to reorder"
                    className="inline-flex size-7 cursor-grab items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <GripVerticalIcon className="size-4" />
                  </button>
                </TableCell>
                {row.cells.map((cell, index) => (
                  <TableCell key={index}>{cell}</TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
