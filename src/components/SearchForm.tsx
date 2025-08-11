"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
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
    // Здесь можно добавить логику поиска
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="query"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Поиск</FormLabel>
              <FormControl>
                <Input
                  placeholder="Введите запрос для поиска"
                  {...field}
                  className="rounded-lg"
                />
              </FormControl>
              <FormDescription>Поиск по каталогу товаров</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          variant="default"
          size="lg"
          className="fd"
        >
          Найти
        </Button>
      </form>
    </Form>
  );
}
