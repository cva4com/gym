// Hình nhỏ của từng bài tập dạng file riêng, để trang nhiều buổi tập không phải nhúng lại cùng một hình (T10).
import { bodySvg, type Sex } from '../../lib/body';
import { allExercises, mainView, type Ex } from '../../lib/exercises';
export async function getStaticPaths() {
  return (await allExercises()).flatMap((ex) => (['m', 'f'] as Sex[]).map((sex) => ({ params: { file: `${ex.id}-${sex}` }, props: { ex, sex } })));
}
export function GET({ props }: { props: { ex: Ex; sex: Sex } }) {
  return new Response(bodySvg(mainView(props.ex), props.sex, props.ex.data.primary, props.ex.data.secondary), { headers: { 'Content-Type': 'image/svg+xml' } });
}
