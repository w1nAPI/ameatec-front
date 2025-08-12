"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  query: z.string().min(2, { message: "Введите не менее 2 символов" }),
});

export default function SearchForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Поиск по запросу:", values.query);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          width: "50%",
        }}
      >
        <FormField
          control={form.control}
          name="query"
          render={({ field }) => (
            <FormItem style={{ flexGrow: 1 }}>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Введите запрос для поиска"
                  style={{ width: "100%" }}
                  className="rounded-lg"
                />
              </FormControl>
            </FormItem>
          )}
        />

        <button
          type="submit"
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
          }}
          aria-label="Поиск"
        >
          <img
            src="/search-alt.png"
            alt="Поиск"
            style={{ width: 35, height: 35, display: "block" }}
          />
        </button>
      </form>
    </Form>
  );
}
