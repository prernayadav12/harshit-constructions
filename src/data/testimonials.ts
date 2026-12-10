/**
 * TESTIMONIALS
 *
 * The entries marked `sample: true` are DESIGN PLACEHOLDERS — they are not
 * real customer endorsements and are labelled as samples on the site.
 * Replace them with verified client stories (with the client's permission),
 * setting `sample: false`. Set `showSamples` to false to hide placeholders.
 */

export type Testimonial = {
  id: string;
  name: string;
  propertyType: string;
  location: string;
  quote: string;
  /** Optional path or URL to a client photograph (with consent). */
  photo?: string;
  sample: boolean;
};

export const showSamples = true;

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sample Client",
    propertyType: "Residential Plot",
    location: "Lucknow",
    quote:
      "Placeholder testimonial: a short note from a family who bought a plot, describing how clearly the process and paperwork were explained to them.",
    sample: true,
  },
  {
    id: "t2",
    name: "Sample Landowner",
    propertyType: "Agricultural Land",
    location: "Uttar Pradesh",
    quote:
      "Placeholder testimonial: a landowner's words about how a sale was coordinated with patience, discretion and respect for the family's wishes.",
    sample: true,
  },
  {
    id: "t3",
    name: "Sample Homeowner",
    propertyType: "Home Construction",
    location: "Lucknow",
    quote:
      "Placeholder testimonial: a homeowner describing how their house was planned around their family and built to an agreed scope and schedule.",
    sample: true,
  },
];
