import type { Post } from "./types";
import { eet20Salon } from "./eet-2-0-salon";
import { certifikatDis } from "./certifikat-dis";
import { eetOff } from "./eet-off";

/** Tất cả bài blog. Thêm bài: tạo file mới trong thư mục này rồi thêm vào danh sách. */
export const POSTS: Post[] = [eet20Salon, certifikatDis, eetOff];
