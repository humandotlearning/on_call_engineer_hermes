import { WaitlistForm } from "@/components/waitlist-form";

export default function Home() {
  return (
    <main>
      <p>Agent-backed incident response</p>
      <h1>
        When prod breaks,
        <br />
        {" "}
        send in the agents first.
      </h1>
      <p>
        On Call Engineer investigates, resolves, and escalates production incidents
        before a human on-call engineer is paged.
      </p>
      <WaitlistForm />
    </main>
  );
}
