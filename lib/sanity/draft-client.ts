import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

/** Client with read token — used only for draft-mode enable route validation */
export const draftModeSanityClient = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN,
});
