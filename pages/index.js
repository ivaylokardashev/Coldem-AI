// file: /pages/index.js

import Head from "next/head";
import { Inter } from "next/font/google";
import { useState } from "react";
import SubmitButton from "@/components/SubmitButton";
import ResponseDisplay from "@/components/ResponseDisplay";
import useApi from "@/hooks/useApi";
import { getUserPrompt } from "../prompts/promptUtils";
import FormField from "@/components/FormField";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const { data, error, loading, fetchData } = useApi();

  const [formData, setFormData] = useState({
    product: "",
    prospect: "",
    painPoints: "",
    valueProp: "",
    tone: "",
    cta: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const submitValue = getUserPrompt(formData);
    await fetchData("/api/openai", "POST", submitValue);
  };

  return (
    <>
      <Head>
        <title>Cold Email Generator</title>
      </Head>

      <main className="container">
        <h1 className={inter.className}>Cold Email Generator</h1>
        <p>Create personalized cold outreach emails instantly.</p>

        <form onSubmit={handleSubmit}>
          <FormField
            label="Product or Service"
            name="product"
            value={formData.product}
            onChange={handleChange}
          />

          <FormField
            label="Target Prospect"
            name="prospect"
            value={formData.prospect}
            onChange={handleChange}
          />

          <FormField
            label="Pain Points"
            name="painPoints"
            value={formData.painPoints}
            onChange={handleChange}
          />

          <FormField
            label="Value Proposition"
            name="valueProp"
            value={formData.valueProp}
            onChange={handleChange}
          />

          <FormField
            label="Tone"
            name="tone"
            value={formData.tone}
            onChange={handleChange}
          />

          <FormField
            label="CTA Goal"
            name="cta"
            value={formData.cta}
            onChange={handleChange}
          />

          <SubmitButton />
        </form>

        <ResponseDisplay data={data} error={error} loading={loading} />
      </main>
    </>
  );
}