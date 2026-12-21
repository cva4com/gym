// Công thức cho các công cụ (AC-25). Tách riêng để viết test.
export function bmi(kg: number, cm: number) { const m = cm / 100; return kg / (m * m); }
/** Phân loại BMI; asian=true dùng ngưỡng WHO châu Á – Thái Bình Dương. */
export function bmiClass(v: number, asian: boolean) {
  const [over, obese] = asian ? [23, 25] : [25, 30];
  return v < 18.5 ? 'under' : v < over ? 'normal' : v < obese ? 'over' : 'obese';
}
/** Mifflin–St Jeor */
export function bmr(sex: 'm' | 'f', kg: number, cm: number, age: number) { return 10 * kg + 6.25 * cm - 5 * age + (sex === 'm' ? 5 : -161); }
export const ACTIVITY = [1.2, 1.375, 1.55, 1.725, 1.9];
/** Epley */
export function oneRm(weight: number, reps: number) { return reps <= 1 ? weight : weight * (1 + reps / 30); }
