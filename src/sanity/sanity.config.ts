import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import {
  PackageIcon,
  TagIcon,
  BasketIcon,
  BillIcon,
  DocumentTextIcon,
  ControlsIcon,
  CogIcon,
  HomeIcon,
  StarIcon,
} from "@sanity/icons";
import { schemaTypes } from "./schemas";
import { sanityConfig } from "./config";

export default defineConfig({
  name: "default",
  title: "Chittu Collections",
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Chittu Collections")
          .items([
            // ── Catalog ──────────────────────────────────────────
            S.listItem()
              .title("Catalog")
              .icon(PackageIcon)
              .child(
                S.list()
                  .title("Catalog")
                  .items([
                    S.documentTypeListItem("product")
                      .title("Products")
                      .icon(PackageIcon),
                    S.documentTypeListItem("category")
                      .title("Categories")
                      .icon(TagIcon),
                  ]),
              ),

            S.divider(),

            // ── Orders ───────────────────────────────────────────
            S.documentTypeListItem("order").title("Orders").icon(BasketIcon),

            S.divider(),

            // ── Marketing ────────────────────────────────────────
            S.listItem()
              .title("Marketing")
              .icon(ControlsIcon)
              .child(
                S.list()
                  .title("Marketing")
                  .items([
                    S.documentTypeListItem("promoCode")
                      .title("Promo Codes")
                      .icon(BillIcon),
                    S.documentTypeListItem("post")
                      .title("Blog Posts")
                      .icon(DocumentTextIcon),
                  ]),
              ),

            S.divider(),

            // ── Settings ─────────────────────────────────────────
            S.listItem()
              .title("Settings")
              .icon(CogIcon)
              .child(
                S.list()
                  .title("Settings")
                  .items([
                    // Singleton: Site Settings
                    S.listItem()
                      .title("Site Settings")
                      .icon(CogIcon)
                      .child(
                        S.document()
                          .schemaType("siteSettings")
                          .documentId("siteSettings")
                          .title("Site Settings"),
                      ),

                    // Singleton: Home Page
                    S.listItem()
                      .title("Home Page Content")
                      .icon(HomeIcon)
                      .child(
                        S.document()
                          .schemaType("homePage")
                          .documentId("homePage")
                          .title("Home Page Content"),
                      ),

                    // Customer Reviews
                    S.documentTypeListItem("review")
                      .title("Customer Reviews")
                      .icon(StarIcon),
                  ]),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
