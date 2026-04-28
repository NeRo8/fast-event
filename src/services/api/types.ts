import type { components, operations } from "./schema.d";

export type { components };

export type RequestBody<T extends keyof operations> = operations[T] extends {
  requestBody?: { content: { "application/json": infer B } };
}
  ? B
  : never;

export type ResponseBody<
  T extends keyof operations,
  S extends keyof operations[T]["responses"] = (200 | 201) &
    keyof operations[T]["responses"],
> = operations[T]["responses"][S] extends {
  content: { "application/json": infer B };
}
  ? B
  : never;

export type PathParams<T extends keyof operations> = operations[T] extends {
  parameters: { path: infer P };
}
  ? P
  : never;

export type ResponseItem<T extends keyof operations> =
  ResponseBody<T> extends (infer I)[] ? I : never;
