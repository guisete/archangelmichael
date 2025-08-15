'use server';

import { selectPersonalizedResources, type SelectPersonalizedResourcesOutput } from '@/ai/flows/select-personalized-resources';
import { profileData, type Profile } from '@/lib/quiz-data';

export async function getResults(score: number): Promise<{ profile: Profile; resources: SelectPersonalizedResourcesOutput }> {
    const determinedProfile = profileData.find(p => score >= p.minScore && score <= p.maxScore);
    
    if (!determinedProfile) {
        throw new Error('Não foi possível determinar o perfil.');
    }

    const resources = await selectPersonalizedResources({ spiritualProfile: determinedProfile.name });

    // Fallback in case the AI call fails or returns an empty object
    const safeResources: SelectPersonalizedResourcesOutput = resources || {
        prayer: '',
        novena: '',
        growthPlan: '',
        readingList: '',
        weeklyPurpose: '',
        specialIntentions: '',
    };

    return { profile: determinedProfile, resources: safeResources };
}
