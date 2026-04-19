import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { RevealSource } from "@/components/RevealSource";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "TypeScript",
  description:
    "TypeScript adds a type system to JavaScript. It catches whole categories of bugs before you run the code — and it makes your editor much smarter.",
  path: "/geo-stack/stack/typescript",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "TypeScript — types, inference, and the errors you don't ship",
  description:
    "TypeScript lets you describe the shape of your data. The compiler checks every piece of code uses it correctly.",
  author: { "@type": "Organization", name: site.author },
  datePublished: site.publishedAt,
};

export default function TypeScriptPage() {
  return (
    <article className="prose-tight">
      <JsonLd data={schema} />

      <header className="mb-6">
        <p className="text-xs uppercase tracking-wider text-accent mb-2">
          Layer 1 · Types & safety
        </p>
        <h1 className="text-3xl font-bold tracking-tight">TypeScript</h1>
        <p className="text-slate-600 mt-2">
          TypeScript is JavaScript plus a type system. You describe the shape
          of your data once, and the compiler checks every place that uses it.
          You get red squiggles in your editor instead of 500 errors at 2am.
        </p>
      </header>

      <section>
        <h2>Inference — you often don&apos;t write types</h2>
        <p>
          TypeScript infers types from what you write. Hover the variables
          below in your editor to see it in action.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              Code
            </div>
            <pre className="rounded-md bg-ink text-slate-100 p-3 text-xs overflow-x-auto leading-relaxed">
              <code>{`const name = "Ada";
const age = 36;
const tags = ["history", "python"];

function greet(who: string) {
  return \`hi \${who}\`;
}`}</code>
            </pre>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              What TypeScript knows
            </div>
            <ul className="space-y-1 text-sm text-slate-700 font-mono">
              <li>
                <span className="text-accent">name</span>: <code>&quot;Ada&quot;</code> (literal string)
              </li>
              <li>
                <span className="text-accent">age</span>: <code>number</code>
              </li>
              <li>
                <span className="text-accent">tags</span>: <code>string[]</code>
              </li>
              <li>
                <span className="text-accent">greet</span>: <code>(who: string) =&gt; string</code>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2>Break me — type errors caught before you run</h2>
        <p>
          Here&apos;s code that looks fine at a glance. TypeScript rejects it
          <em> at compile time</em>. Each comment is the error you&apos;d see.
        </p>
        <RevealSource label="Show the broken example">
{`type User = {
  id: string;
  email: string;
  plan: "free" | "pro";
};

function upgrade(user: User) {
  return { ...user, plan: "pro" as const };
}

const u = { id: "1", email: "a@b.com", plan: "free" };

// ❌ Argument of type '{ ..., plan: string }' is not assignable
//    to parameter of type 'User'. Types of property 'plan' are incompatible.
//    Type 'string' is not assignable to type '"free" | "pro"'.
upgrade(u);

// ❌ Property 'name' does not exist on type 'User'.
console.log(u.name);

// ❌ This comparison appears to be unintentional because the types
//    '"free" | "pro"' and '"basic"' have no overlap.
if (u.plan === "basic") {}
`}
        </RevealSource>
        <p className="text-sm text-slate-500 mt-3">
          Each of those mistakes would have made it to production in plain
          JavaScript. With TypeScript they never compile — your editor flags
          them as you type.
        </p>
      </section>

      <section className="mt-8">
        <h2>Why it pairs so well with React</h2>
        <p>
          Every component has props. TypeScript lets you describe those props
          once, and then every place that uses the component is checked. If
          you rename a prop, you instantly see every file that needs updating.
        </p>
        <RevealSource label="Show a typed component">
{`type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: "primary" | "ghost";
};

export function Button({ label, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button onClick={onClick} data-variant={variant}>
      {label}
    </button>
  );
}`}
        </RevealSource>
      </section>
    </article>
  );
}
