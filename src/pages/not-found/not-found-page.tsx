import { Link } from 'react-router';
import { ROUTE_PATH } from '@/shared/constants/route-path';

export const NotFoundPage = () => {
  return (
    <>
      <title>페이지를 찾을 수 없어요 | 블룸잇</title>
      <h1>페이지를 찾을 수 없어요</h1>
      <p>주소가 바뀌었거나 없는 페이지예요.</p>
      <Link to={ROUTE_PATH.HOME}>홈으로 가기</Link>
    </>
  );
};
