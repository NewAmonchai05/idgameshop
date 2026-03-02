import React from "react";
import { FacebookIcon, LineIcon, EmailIcon } from "../components/Icons";

export default function Contact() {
  return (
    <div className="container mx-auto py-8">
      <h2 className="text-3xl font-semibold text-accent mb-6">ติดต่อเรา</h2>
      <div className="mb-6">
        <img
          src="/images/contactbanner.jpg"
          alt="Contact Banner"
          className="w-full rounded neon-border"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center gap-4 p-4 neon-border rounded">
          <FacebookIcon />
          <div>
            <h4 className="font-semibold">Facebook</h4>
            <p>New Game Shop eiei</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 neon-border rounded">
          <LineIcon />
          <div>
            <h4 className="font-semibold">Line</h4>
            <p>@newgamesshop</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 neon-border rounded md:col-span-2">
          <EmailIcon />
          <div>
            <h4 className="font-semibold">Email</h4>
            <p>support@newgamesshop.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}