/**
 * Модуль экспортирует компонент главной страницы приложения, который отображает заголовок и форму для управления учетными записями.
 */

import { AccountForm } from "@/components/AccountForm";
import { ruVoc } from "@/utils/vocabulary";

export default function Home() {
  return (
    <main className="min-h-screen py-10 px-4">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold text-slate-800 mb-6">
          {ruVoc.FORM_TITLE}
        </h1>
        <AccountForm />
      </div>
    </main>
  );
}
