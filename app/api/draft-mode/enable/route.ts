import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { draftModeSanityClient } from "@/lib/sanity/draft-client";

export const { GET } = defineEnableDraftMode({
  client: draftModeSanityClient,
});
