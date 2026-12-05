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

interface PrivacySection {
    title: string;
    content: string;
    list?: string[];
}

interface PrivacyDict {
    title: string;
    effectiveDate: string;
    intro: string;
    summary: string;
    sections: PrivacySection[];
}

export function MainPrivacy({privacy}: {privacy: PrivacyDict}) {
    return (
        <Main>
            <div className={cn("flex flex-col w-full", gapTokens.xxl)}>
                <div className={cn("flex flex-col", gapTokens.xs)}>
                    <Header size={1}>{privacy.title}</Header>
                    <Text size="small">{privacy.effectiveDate}</Text>
                </div>

                <div className={cn("flex flex-col", gapTokens.md)}>
                    <Text>{privacy.intro}</Text>
                    <Text weight="bold">{privacy.summary}</Text>
                </div>

                <div className={cn("flex flex-col w-full", gapTokens.md)}>
                    {privacy.sections.map((section, index) => (
                        <Card key={index} variant="subtle">
                            <CardContent className={cn("flex flex-col", gapTokens.sm)}>
                                <DescriptionBlock
                                    variant="small"
                                    header={section.title}
                                    description={section.content}
                                />
                                {section.list && (
                                    <div className={cn("flex flex-col", gapTokens.sm)}>
                                        {section.list.map((item, itemIndex) => (
                                            <Card key={itemIndex} variant={"inset-shadowed"}>
                                                <CardContent>
                                                    <Text size="small">{item}</Text>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </Main>
    );
}
