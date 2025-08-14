import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BookOpen } from "lucide-react"
import { Header } from "@/components/layout/header"

export default function LibraryPage() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-8">
          <Card className="w-full max-w-4xl mx-auto shadow-xl">
              <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                      <BookOpen className="w-12 h-12 text-accent" />
                  </div>
                  <CardTitle className="text-4xl font-headline">Biblioteca Espiritual</CardTitle>
                  <CardDescription className="text-lg">Uma coleção de recursos para auxiliá-lo em sua jornada espiritual.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="item-1">
                          <AccordionTrigger className="text-2xl font-semibold">Orações a São Miguel</AccordionTrigger>
                          <AccordionContent className="text-lg space-y-4">
                              <p><strong>Oração Original a São Miguel Arcanjo:</strong><br/>
                              "Ó Glorioso Príncipe da milícia celestial, São Miguel Arcanjo, defendei-nos no combate e na terrível luta que estamos travando contra os principados e potestades, contra os governantes deste mundo de trevas, contra os espíritos malignos. Vinde em auxílio do homem, que Deus Todo-Poderoso criou imortal, fez à Sua imagem e semelhança, e redimiu por um grande preço da tirania de Satanás..."</p>
                               <p><strong>Pequena Oração a São Miguel:</strong><br/>
                              "São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos, e vós, príncipe da milícia celestial, pela virtude divina, precipitai no inferno a satanás e a todos os espíritos malignos que andam pelo mundo para perder as almas. Amém."</p>
                          </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2">
                          <AccordionTrigger className="text-2xl font-semibold">Meditações Diárias</AccordionTrigger>
                          <AccordionContent className="text-lg space-y-2">
                              <p><strong>Sobre a Humildade:</strong> Reflita sobre Filipenses 2:3, "Nada façais por partidarismo ou vanglória, mas por humildade, considerando cada um os outros superiores a si mesmo." Como você pode praticar a humildade em suas interações hoje?</p>
                              <p><strong>Sobre a Confiança:</strong> Medite sobre Provérbios 3:5-6, "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento. Reconhece-o em todos os teus caminhos, and ele endireitará as tuas veredas." Onde você precisa depositar mais confiança em Deus?</p>
                              <p><strong>Sobre o Amor:</strong> Considere 1 Coríntios 13:4-7. Qual aspecto do amor — paciência, bondade, etc. — Deus está chamando você para cultivar mais profundamente hoje?</p>
                          </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3">
                          <AccordionTrigger className="text-2xl font-semibold">Testemunhos de Conversão</AccordionTrigger>
                          <AccordionContent className="text-lg">
                              <p>Explore histórias de como a fé em Deus e a intercessão dos santos transformaram vidas. Testemunhos nos lembram do poder da graça e da infinita misericórdia de Deus. Procure histórias de santos como Santo Agostinho ou figuras modernas que compartilharam sua jornada das trevas para a luz. Essas histórias podem inspirar esperança e fortalecer sua própria fé.</p>
                          </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-4">
                          <AccordionTrigger className="text-2xl font-semibold">Dicas Práticas para o Crescimento Espiritual</AccordionTrigger>
                          <AccordionContent className="text-lg space-y-2">
                              <p><strong>Comece Pequeno:</strong> Se você é novo na oração diária, comece com apenas cinco minutos. A consistência é mais importante do que a duração no início.</p>
                              <p><strong>Crie um Espaço de Oração:</strong> Designe um canto pequeno e tranquilo em sua casa para a oração. Ter um espaço físico pode ajudá-lo a entrar mental e espiritualmente na oração com mais facilidade.</p>
                              <p><strong>Examine sua Consciência:</strong> Termine cada dia com um breve exame de consciência. Agradeça a Deus pelas bênçãos do dia e peça perdão por suas falhas. Isso cria o hábito da autoconsciência e do arrependimento.</p>
                              <p><strong>Encontre uma Comunidade:</strong> A fé não foi feita para ser vivida isoladamente. Junte-se a um estudo bíblico ou a um grupo de oração em sua paróquia local para encontrar apoio e encorajamento de outros fiéis.</p>
                          </AccordionContent>
                      </AccordionItem>
                  </Accordion>
              </CardContent>
          </Card>
      </div>
    </>
  )
}
