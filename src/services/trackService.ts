import { tracks } from "../data/tracks";
import type { LessonStatus, Student, Track } from "../types";

const lessonsOf = (track: Track) =>
  track.modules.flatMap((m) => m.units.flatMap((u) => u.lessons));

export const trackService = {
  all: () => tracks,
  byId: (id?: string) => tracks.find((t) => t.id === id),
  lesson: (id?: string) => tracks.flatMap(lessonsOf).find((l) => l.id === id),
  pending: (track: Track, s: Student) =>
    lessonsOf(track).filter((l) => !s.completedLessons.includes(l.id)),
  progress(track: Track, s: Student) {
    const total = lessonsOf(track).length;
    const done = total - this.pending(track, s).length;
    return {
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0,
    };
  },
  status(track: Track, s: Student, lessonId: string): LessonStatus {
    if (s.completedLessons.includes(lessonId)) return "done";
    return this.pending(track, s)[0]?.id === lessonId ? "current" : "locked";
  },
};
