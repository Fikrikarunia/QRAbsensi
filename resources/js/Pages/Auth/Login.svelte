<script>
    import { QrCode, Eye, EyeOff, ArrowRight } from 'lucide-svelte';
    import { useForm } from '@inertiajs/svelte';

    let activeRole = $state('admin'); // 'admin' | 'mahasiswa'
    let showPassword = $state(false);

    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function togglePassword() {
        showPassword = !showPassword;
    }

    function handleLogin(e) {
        e.preventDefault();
        form.post('/login');
    }
</script>

<svelte:head>
    <title>Login - QR-Attend</title>
</svelte:head>

<div class="min-h-screen bg-background font-body-md text-on-background flex antialiased">
    <!-- Left Branding Pane (Hidden on Mobile) -->
    <div class="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden flex-col items-center justify-center p-xl">
        <!-- Abstract Background Image/Pattern -->
        <div class="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEjLPW1f6xnCOhtZLGiYu4hIjdrjPKCXIpKUAHKetAVXXvBeuk0cR6VURIA4ltAskDFJ0GBic5rG0AYL-HG0Fbxz5ObOdbObIZ_EDcvQMInfPg0CyDTtLveGZ7t_8n19lAInpozY9oBR7DlDTPljSN7IvuYhsfiRYV92gHaPkk0cBhb0YeIz5_h2-C88XKk6S-TGaF9WG9ILNFIfDNwZ9RJ3t4az_9VHZJGrbu3JCVM7v_l0np06_YVBh3CEjnzEvDVIAIQXmK9S4v');"></div>
        <!-- Subtle Gradient Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        <div class="relative z-10 text-center max-w-lg">
            <div class="flex justify-center mb-md">
                <QrCode size={64} class="text-on-primary" strokeWidth={1} />
            </div>
            <h1 class="font-h1 text-h1 text-on-primary mb-md tracking-tight">QR-Attend</h1>
            <p class="font-body-lg text-body-lg text-inverse-primary leading-relaxed">
                Secure, seamless academic attendance management. Empowering modern institutions with disciplined structure and reliable verification.
            </p>
        </div>
    </div>
    
    <!-- Right Form Pane -->
    <div class="w-full lg:w-1/2 flex flex-col items-center justify-center p-gutter md:p-xl bg-surface relative">
        <div class="w-full max-w-[440px]">
            <!-- Mobile Logo (Hidden on Desktop) -->
            <div class="lg:hidden flex flex-col items-center mb-lg text-center">
                <QrCode size={48} class="text-primary mb-xs" strokeWidth={1} />
                <h1 class="font-h2 text-h2 text-primary tracking-tight">QR-Attend</h1>
            </div>
            
            <!-- Login Card Container -->
            <div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-md md:p-gutter shadow-[0px_4px_12px_rgba(27,58,107,0.04)] relative z-10">
                <div class="mb-lg">
                    <h2 class="font-h3 text-h3 text-on-surface mb-xs">Sign In</h2>
                    <p class="font-body-md text-body-md text-on-surface-variant">Enter your credentials to access your dashboard.</p>
                </div>
                
                <!-- Role Selection Tabs (Segmented Control) -->
                <div class="flex bg-surface-container rounded-lg p-xs mb-lg border border-outline-variant/50">
                    <!-- Admin Tab -->
                    <button 
                        class="flex-1 py-sm px-xs text-center font-label-sm text-label-sm rounded transition-all {activeRole === 'admin' ? 'bg-surface-container-lowest text-primary shadow-[0px_2px_4px_rgba(0,0,0,0.05)] border border-outline-variant cursor-default' : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 cursor-pointer'}"
                        type="button"
                        onclick={() => activeRole = 'admin'}
                    >
                        Admin / Dosen
                    </button>
                    <!-- Mahasiswa Tab -->
                    <button 
                        class="flex-1 py-sm px-xs text-center font-label-sm text-label-sm rounded transition-all {activeRole === 'mahasiswa' ? 'bg-surface-container-lowest text-primary shadow-[0px_2px_4px_rgba(0,0,0,0.05)] border border-outline-variant cursor-default' : 'text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 cursor-pointer'}" 
                        type="button"
                        onclick={() => activeRole = 'mahasiswa'}
                    >
                        Mahasiswa
                    </button>
                </div>
                
                <!-- Login Form -->
                <form class="space-y-md" onsubmit={handleLogin}>
                    <!-- Identifier Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="email">
                            Email
                        </label>
                        <input 
                            class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 {form.errors.email ? 'border-error focus:border-error' : ''}" 
                            id="email" 
                            placeholder="Enter your email address" 
                            required 
                            type="email"
                            bind:value={form.email}
                        />
                        {#if form.errors.email}
                            <p class="text-error text-sm mt-1">{form.errors.email}</p>
                        {/if}
                    </div>
                    
                    <!-- Password Field -->
                    <div>
                        <div class="flex justify-between items-center mb-xs">
                            <label class="block font-label-sm text-label-sm text-on-surface" for="password">Password</label>
                            <a class="font-label-sm text-label-sm text-primary hover:text-primary-container transition-colors" href="/forgot-password">Forgot password?</a>
                        </div>
                        <div class="relative">
                            <input 
                                class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 pr-10 {form.errors.password ? 'border-error focus:border-error' : ''}" 
                                id="password" 
                                placeholder="••••••••" 
                                required 
                                type={showPassword ? "text" : "password"}
                                bind:value={form.password}
                            />
                            <button 
                                aria-label="Toggle password visibility" 
                                class="absolute inset-y-0 right-0 flex items-center pr-sm text-on-surface-variant hover:text-primary transition-colors" 
                                type="button"
                                onclick={togglePassword}
                            >
                                {#if showPassword}
                                    <EyeOff size={20} strokeWidth={1.5} />
                                {:else}
                                    <Eye size={20} strokeWidth={1.5} />
                                {/if}
                            </button>
                        </div>
                        {#if form.errors.password}
                            <p class="text-error text-sm mt-1">{form.errors.password}</p>
                        {/if}
                    </div>
                    
                    <!-- Action Area -->
                    <div class="pt-sm">
                        <button 
                            class="w-full bg-primary text-on-primary font-label-sm text-label-sm py-sm px-md rounded hover:bg-primary-container transition-colors shadow-[0px_4px_12px_rgba(27,58,107,0.08)] flex justify-center items-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed" 
                            type="submit"
                            disabled={form.processing}
                        >
                            <span>{form.processing ? 'Signing In...' : 'Sign In Securely'}</span>
                            <ArrowRight size={18} strokeWidth={2} />
                        </button>
                    </div>
                </form>
            </div>
            
            <!-- Footer Links -->
            <div class="mt-lg text-center">
                <p class="font-label-sm text-label-sm text-on-surface-variant mb-2">
                    Don't have an account? 
                    <a class="text-primary hover:underline ml-1 font-semibold" href="/register">Register Here</a>
                </p>
                <p class="font-label-sm text-label-sm text-on-surface-variant">
                    Having trouble accessing your account? 
                    <a class="text-primary hover:underline ml-1" href="/support">Contact IT Support</a>
                </p>
            </div>
        </div>
    </div>
</div>
