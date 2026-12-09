import { defineCollection, z } from "astro:content";

export const coursesValues: string[] = [
  "2 - 4 mois",
  "4 - 6 mois",
  "6 mois et +",
  "Rééducation",
  "Intermédiaire",
  "Tous niveaux",
  "CSAU",
  "Secrétariat",
];

const teachers = [
  "sandrine",
  "laurent",
  "fred",
  "lena",
  "nathalie",
  "yoan",
  "marie",
  "patrick",
  "anthony",
  "valerie",
  "christophe",
  "badis",
  "kevin",
  "guillaume",
  "dominique",
  "martineC",
  "martineD",
  "ghita",
  "anneSophie",
  "charlene",
] as const;

const coursesCollection = defineCollection({
  type: "content",
  schema: z.object({
    // optional important notice, highlighted above the schedule
    important_message: z.string().trim().optional(),
    // one entry per day with courses (e.g. a Wednesday and a Saturday in the same week)
    days: z.array(
      z.object({
        date: z.coerce.date(),
        courses: z.array(
          z
            .object({
              hour_interval: z.string(),
              courseName: z.enum(coursesValues).optional(),
              // free text for exceptional courses, takes precedence over courseName
              customCourseName: z.string().trim().optional(),
              teachers: z.array(z.enum(teachers)),
            })
            .refine((course) => course.courseName || course.customCourseName, {
              message: "courseName or customCourseName is required",
            }),
        ),
      }),
    ),
  }),
});

export const collections = {
  courses: coursesCollection,
};
