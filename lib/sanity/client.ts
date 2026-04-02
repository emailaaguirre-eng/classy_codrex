import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export function getSanityClient(preview = false): SanityClient {
  return createClient({
    projectId: projectId || "placeholder",
    dataset,
    apiVersion,
    useCdn: preview ? false : process.env.NODE_ENV === "production",
    perspective: preview ? "previewDrafts" : "published",
    token: preview ? process.env.SANITY_API_READ_TOKEN : undefined,
  });
}
