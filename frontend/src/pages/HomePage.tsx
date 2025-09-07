
import { Button } from "../components/ui/button"
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
interface Props { }

function HomePage(props: Props) {
    const navigate = useNavigate();
    const { } = props

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5  p-4">
            <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] -z-50 bg-cover bg-no-repeat bg-center opacity-5" />

            <Card className="glass w-full max-w-md mx-auto relative z-10">
                <CardHeader className="text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                        <span className="text-2xl text-primary-foreground font-bold">MC</span>
                    </div>
                    <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        ModernChat
                    </CardTitle>
                    <CardDescription>Experience real-time messaging with a beautiful, modern interface</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button
                        onClick={() => navigate("/auth/signin")}
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                    >
                        Get Started
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">Join thousands of users already chatting</p>
                </CardContent>
            </Card>
        </div>
    )
}

export default HomePage
