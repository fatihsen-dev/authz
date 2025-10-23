"use client";

import { useEffect, useState } from "react";
import { BundledLanguage, codeToHtml } from "shiki";

interface Props {
  children: string;
  lang: BundledLanguage;
}

export default function CodeBlock(props: Props) {
  const [out, setOut] = useState<string>("");

  useEffect(() => {
    const getOut = async () => {
      const out = await codeToHtml(props.children, {
        lang: props.lang,
        theme: "github-dark",
      });
      setOut(out);
    };
    getOut();
  }, [props.children, props.lang]);

  return <div dangerouslySetInnerHTML={{ __html: out }} />;
}
