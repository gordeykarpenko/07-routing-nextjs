import axios from "axios";
import type { Note, NoteTag } from "../types/note";
const client = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: { Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}` },
});
export interface FetchNotesParams {
  page: number;
  perPage: number;
  search?: string;
  tag?: string;
}
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface CreateNoteParams {
  title: string;
  content: string;
  tag: NoteTag;
}
export async function fetchNotes({
  page,
  perPage,
  search,
  tag,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await client.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag && tag !== "all" ? { tag } : {}),
    },
  });
  return data;
}
export async function createNote(values: CreateNoteParams): Promise<Note> {
  const { data } = await client.post<Note>("/notes", values);
  return data;
}
export async function deleteNote(id: string): Promise<Note> {
  const { data } = await client.delete<Note>(`/notes/${id}`);
  return data;
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await client.get<Note>(`/notes/${id}`);
  return data;
}
