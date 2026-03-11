import { LikeService } from './like.service';
import type { CurrentUserPayload } from '../common/decorators/current-user.decorator';
export declare class LikeController {
    private readonly likeService;
    constructor(likeService: LikeService);
    like(id: string, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
    unlike(id: string, user: CurrentUserPayload): Promise<{
        message: string;
    }>;
}
