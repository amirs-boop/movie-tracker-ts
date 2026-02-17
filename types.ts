export interface IMovie {
  id: number;
  title: string;
  isWatched: boolean; // Обязательное поле по ТЗ [cite: 167, 172]
  likes: number;
}