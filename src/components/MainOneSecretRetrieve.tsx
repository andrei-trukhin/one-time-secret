"use client";

import {Main} from "@/components/Main";
import SecretDisplay from "@/components/SecretDisplay";
import {SecretFetchProvider} from "@/components/SecretFetchProvider";

export function MainOneSecretRetrieve() {
    return (
        <SecretFetchProvider>
            <Main>
                <SecretDisplay/>
            </Main>
        </SecretFetchProvider>
    );
}
