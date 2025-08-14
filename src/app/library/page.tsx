import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BookOpen } from "lucide-react"

export default function LibraryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
        <Card className="w-full max-w-4xl mx-auto shadow-xl">
            <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                    <BookOpen className="w-12 h-12 text-accent" />
                </div>
                <CardTitle className="text-4xl font-headline">Spiritual Library</CardTitle>
                <CardDescription className="text-lg">A collection of resources to aid you in your spiritual journey.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-2xl font-semibold">Prayers to St. Michael</AccordionTrigger>
                        <AccordionContent className="text-lg space-y-4">
                            <p><strong>Original Prayer to St. Michael the Archangel:</strong><br/>
                            "O Glorious Prince of the heavenly host, St. Michael the Archangel, defend us in the battle and in the terrible warfare that we are waging against the principalities and powers, against the rulers of this world of darkness, against the evil spirits. Come to the aid of man, whom Almighty God created immortal, made in His own image and likeness, and redeemed at a great price from the tyranny of Satan..."</p>
                             <p><strong>Short Prayer to St. Michael:</strong><br/>
                            "Saint Michael the Archangel, defend us in battle. Be our protection against the wickedness and snares of the devil; May God rebuke him, we humbly pray; And do thou, O Prince of the Heavenly Host, by the power of God, cast into hell Satan and all evil spirits who wander through the world for the ruin of souls. Amen."</p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-2xl font-semibold">Daily Meditations</AccordionTrigger>
                        <AccordionContent className="text-lg space-y-2">
                            <p><strong>On Humility:</strong> Reflect on Philippians 2:3, "Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves." How can you practice humility in your interactions today?</p>
                            <p><strong>On Trust:</strong> Meditate on Proverbs 3:5-6, "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight." Where do you need to place more trust in God?</p>
                            <p><strong>On Love:</strong> Consider 1 Corinthians 13:4-7. Which aspect of love—patience, kindness, etc.—is God calling you to cultivate more deeply today?</p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-2xl font-semibold">Conversion Testimonies</AccordionTrigger>
                        <AccordionContent className="text-lg">
                            <p>Explore stories of how faith in God and the intercession of the saints have transformed lives. Testimonies remind us of the power of grace and the infinite mercy of God. Seek out stories from saints like St. Augustine or modern figures who have shared their journey from darkness to light. These stories can inspire hope and strengthen your own faith.</p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                        <AccordionTrigger className="text-2xl font-semibold">Practical Tips for Spiritual Growth</AccordionTrigger>
                        <AccordionContent className="text-lg space-y-2">
                            <p><strong>Start Small:</strong> If you're new to daily prayer, begin with just five minutes. Consistency is more important than duration at the start.</p>
                            <p><strong>Create a Prayer Space:</strong> Designate a small, quiet corner in your home for prayer. Having a physical space can help you mentally and spiritually enter into prayer more easily.</p>
                            <p><strong>Examine Your Conscience:</strong> End each day with a brief examination of conscience. Thank God for the blessings of the day and ask for forgiveness for your failings. This builds a habit of self-awareness and repentance.</p>
                            <p><strong>Find a Community:</strong> Faith is not meant to be lived in isolation. Join a Bible study or a prayer group at your local parish to find support and encouragement from fellow believers.</p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    </div>
  )
}
