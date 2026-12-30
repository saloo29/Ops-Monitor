import { z } from "zod";
import { PRIORITY, STATUS } from "../utils/enums.js";

export const IncidentSchema = z.object({
  title: z.string().trim().min(5, "Title cannot be too short").max(150, "Title cannot exceed 150 characters"),
  description: z.string().trim().min(10, "Add more decription for the incident.").max(5000, "Description cannot exceed 5000 characters"),
  priority: z.enum(Object.values(PRIORITY)).optional().default('LOW'),
  status: z.enum(Object.values(STATUS)).default('OPEN'),
  teamId: z.uuid().nullable().optional()
})

const emptyQueryValue = (value) => value === "" ? undefined : value;

export const IncidentListQuerySchema = z.object({
  page: z.preprocess(emptyQueryValue, z.coerce.number().int().min(1).default(1)),
  limit: z.preprocess(emptyQueryValue, z.coerce.number().int().min(1).max(100).default(10)),
  sort: z.preprocess(
    emptyQueryValue,
    z.enum(["createdAt", "priority", "status"]).default("createdAt")
  ),
  status: z.preprocess(emptyQueryValue, z.enum(Object.values(STATUS)).optional()),
  search: z.preprocess(
    emptyQueryValue,
    z.string().trim().max(100, "Search cannot exceed 100 characters").optional()
  ),
});

export const IncidentIdSchema = z.uuid();


export const PatchIncidentSchema = z.object({
  description: z.string().trim().min(20, "Description cannot be this short").max(5000, "Description cannot exceed 5000 characters").optional(),
  status: z.enum(Object.values(STATUS)).optional(),
  priority: z.enum(Object.values(PRIORITY)).optional(),
  assigneeId: z.uuid().optional()
})
