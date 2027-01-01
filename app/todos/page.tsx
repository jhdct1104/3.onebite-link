import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { createClient } from "@/utils/supabase/server";

async function TodoList() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: todos, error } = await supabase.from("todos").select();

  if (error) return <p>{error.message}</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}

export const metadata: Metadata = {
  title: "할 일",
  description: "할 일 목록",
};

export default function Page() {
  return (
    <Suspense fallback={<p>불러오는 중...</p>}>
      <TodoList />
    </Suspense>
  );
}
