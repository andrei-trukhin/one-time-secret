import {Card, CardContent, Text} from "@/components/atoms";

interface PlainTextSecretProps {
  secret: string;
}

export function PlainTextSecret({ secret }: PlainTextSecretProps) {
  return (
      <Card variant={"subtle"}>
        <CardContent>
          <Text size={"small"}>
            {secret}
          </Text>
        </CardContent>
      </Card>
  );
}
