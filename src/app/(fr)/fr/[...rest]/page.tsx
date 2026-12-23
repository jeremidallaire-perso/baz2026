import { notFound } from 'next/navigation';

// Any URL that matches no other route in this language renders this language's 404 page.
export default function CatchAll() {
    notFound();
}
