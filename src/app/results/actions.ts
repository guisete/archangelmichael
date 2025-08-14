'use server';

import { selectPersonalizedResources, type SelectPersonalizedResourcesOutput } from '@/ai/flows/select-personalized-resources';
import { profileData, type Profile } from '@/lib/quiz-data';

export async function getResults(score: number): Promise<{ profile: Profile; resources: SelectPersonalizedResourcesOutput }> {
    const determinedProfile = profileData.find(p => score >= p.minScore && score <= p.maxScore);
    
    if (!determinedProfile) {
        throw new Error('Could not determine profile.');
    }

    const resources = await selectPersonalizedResources({ spiritualProfile: determinedProfile.name });

    return { profile: determinedProfile, resources };
}
