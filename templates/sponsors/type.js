import {zColor} from '@remotion/zod-types';
import {z} from 'zod';

export const LayerSchema = z.object({
    level: z.enum(['gold', 'silver', 'bronze']),
    logoUrl: z.url()
});