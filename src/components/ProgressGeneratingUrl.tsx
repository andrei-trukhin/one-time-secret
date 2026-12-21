import React, {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {ProgressBar} from "@/components/ProgressBar";
import {Card, CardContent, cn, colorTokens, DescriptionBlock, gapTokens, Text} from "@/components/atoms";

export interface ProgressGeneratingUrlProps {
    onProgressCompleted: () => void;
    doFinishProgress?: boolean;
}

const STOP_ON_PROGRESS_IF_NOT_READY = 94;
const MAX_PROGRESS = 100;
const SLOW_TICK_MIN_MS = 200;
const SLOW_TICK_MAX_MS = 500;
const SLOW_STEP_MIN = 1;
const SLOW_STEP_MAX = 5;
const FINISH_TICK_MS = 50;
const FINISH_STEP = 3;

const randomBetween = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

export const ProgressGeneratingUrl: ({onProgressCompleted, doFinishProgress}: ProgressGeneratingUrlProps) => React.JSX.Element =
    ({
         onProgressCompleted,
         doFinishProgress
     }: ProgressGeneratingUrlProps) => {

        const {t} = useTranslation();
        const [currentProgress, setCurrentProgress] = useState(0);
        const completedRef = useRef(false);

        useEffect(() => {
            if (doFinishProgress) {
                return;
            }

            let timeoutId: ReturnType<typeof setTimeout>;

            const scheduleNextTick = () => {
                timeoutId = setTimeout(() => {
                    setCurrentProgress((prev) => {
                        if (prev >= STOP_ON_PROGRESS_IF_NOT_READY) {
                            return prev;
                        }
                        const next = prev + randomBetween(SLOW_STEP_MIN, SLOW_STEP_MAX);
                        return Math.min(next, STOP_ON_PROGRESS_IF_NOT_READY);
                    });
                    scheduleNextTick();
                }, randomBetween(SLOW_TICK_MIN_MS, SLOW_TICK_MAX_MS));
            };

            scheduleNextTick();

            return () => clearTimeout(timeoutId);
        }, [doFinishProgress]);

        useEffect(() => {
            if (!doFinishProgress) {
                return;
            }

            const intervalId = setInterval(() => {
                setCurrentProgress((prev) => {
                    if (prev >= MAX_PROGRESS) {
                        return prev;
                    }
                    const next = Math.min(prev + FINISH_STEP, MAX_PROGRESS);
                    if (next >= MAX_PROGRESS && !completedRef.current) {
                        completedRef.current = true;
                        onProgressCompleted();
                    }
                    return next;
                });
            }, FINISH_TICK_MS);

            return () => clearInterval(intervalId);
        }, [doFinishProgress, onProgressCompleted]);



        return (
            <div className={cn(
                'flex flex-col',
                gapTokens.md
            )}>
                <div className={cn(
                    'flex flex-col',
                    gapTokens.sm
                )}>
                    <ProgressBar
                        currentProgress={currentProgress}
                        currentLabel={"%"}
                        totalProgress={MAX_PROGRESS}/>
                    <div className={cn(
                        'w-full',
                        'items-center'
                    )}>
                        <Text
                            className={cn(
                                colorTokens.neutral.textMuted,
                                'animate-pulse',
                                'text-center'
                            )}
                            size={"small"}>
                            {doFinishProgress ? t('home.share.progress.finalizing') : t('home.share.progress.encrypting')}
                        </Text>
                    </div>
                </div>

                <Card variant={"subtle"}>
                    <CardContent>
                        <DescriptionBlock
                            variant={"small"}
                            header={t('home.share.progress.almostThere')}
                            description={t('home.share.progress.almostThereDescription')}/>
                    </CardContent>
                </Card>
            </div>
        );

    }
