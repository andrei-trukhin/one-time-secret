import {Main} from "@/components/Main";
import {
    Card,
    CardContent,
    cn,
    DescriptionBlock,
    gapTokens,
    Header,
    Text,
} from "@/components/atoms";

interface Step {
    title: string;
    description: string;
}

interface Feature {
    title: string;
    description: string;
    points: string[];
}

interface AboutDict {
    title: string;
    description: string;
    creationFlow: {
        title: string;
        description: string;
        steps: Record<string, Step>;
    };
    retrievalFlow: {
        title: string;
        description: string;
        steps: Record<string, Step>;
    };
    enhancedSecurity: {
        title: string;
        description: string;
        features: Record<string, Feature>;
    };
}

export function MainAbout({about}: {about: AboutDict}) {
    return (
        <Main>
            <div className={cn("flex flex-col w-full", gapTokens.xxl)}>
                <DescriptionBlock header={about.title} description={about.description}/>

                <section className={cn("flex flex-col w-full", gapTokens.md)}>
                    <DescriptionBlock
                        variant="small"
                        header={about.creationFlow.title}
                        description={about.creationFlow.description}
                    />
                    <div className={cn("grid sm:grid-cols-2", gapTokens.md)}>
                        {Object.entries(about.creationFlow.steps).map(([key, step]) => (
                            <Card key={key} variant="subtle">
                                <CardContent>
                                    <DescriptionBlock
                                        variant="tiny"
                                        header={step.title}
                                        description={step.description}
                                    />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className={cn("flex flex-col w-full", gapTokens.md)}>
                    <DescriptionBlock
                        variant="small"
                        header={about.retrievalFlow.title}
                        description={about.retrievalFlow.description}
                    />
                    <div className={cn("grid sm:grid-cols-2", gapTokens.md)}>
                        {Object.entries(about.retrievalFlow.steps).map(([key, step]) => (
                            <Card key={key} variant="subtle">
                                <CardContent>
                                    <DescriptionBlock
                                        variant="tiny"
                                        header={step.title}
                                        description={step.description}
                                    />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>

                <section className={cn("flex flex-col w-full", gapTokens.md)}>
                    <DescriptionBlock
                        variant="small"
                        header={about.enhancedSecurity.title}
                        description={about.enhancedSecurity.description}
                    />
                    <div className={cn("flex flex-col", gapTokens.md)}>
                        {Object.entries(about.enhancedSecurity.features).map(([key, feature]) => (
                            <Card key={key} variant="subtle">
                                <CardContent className={cn("flex flex-col", gapTokens.sm)}>
                                    <Header size={4}>{feature.title}</Header>
                                    <Text size="small">{feature.description}</Text>
                                    <div className={cn("flex flex-col", gapTokens.sm)}>
                                        {feature.points.map((point, index) => (
                                            <Card key={index} variant={"inset-shadowed"}>
                                                <CardContent>
                                                    <Text size="small">{point}</Text>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </Main>
    );
}
