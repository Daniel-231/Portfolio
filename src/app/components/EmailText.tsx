import React from "react";

// An email address as text that wraps well. An address has no spaces, so in a
// narrow box the browser would otherwise cut it at a random letter. The <wbr>
// tells it to break before the "@" first.
//
// Put [overflow-wrap:anywhere] on the parent as well, as the last resort for
// boxes narrower than the part before the "@".
export default function EmailText({ email }: { email: string }): React.ReactNode {
  const [name, domain] = email.split("@");

  return (
    <>
      {name}
      <wbr />@{domain}
    </>
  );
}
