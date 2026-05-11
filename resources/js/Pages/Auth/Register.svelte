<script>
    import { QrCode, Eye, EyeOff, ArrowRight } from 'lucide-svelte';
    import { useForm } from '@inertiajs/svelte';

    let showPassword = $state(false);
    let showConfirmPassword = $state(false);

    const form = useForm({
        name: '',
        npm: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function togglePassword() {
        showPassword = !showPassword;
    }

    function toggleConfirmPassword() {
        showConfirmPassword = !showConfirmPassword;
    }

    function handleRegister(e) {
        e.preventDefault();
        form.post('/register');
    }
</script>

<svelte:head>
    <title>Register - QR-Attend</title>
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
                Join the platform. Manage your academic attendance with discipline and ease.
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
            
            <!-- Register Card Container -->
            <div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-md md:p-gutter shadow-[0px_4px_12px_rgba(27,58,107,0.04)] relative z-10">
                <div class="mb-lg">
                    <h2 class="font-h3 text-h3 text-on-surface mb-xs">Create Account</h2>
                    <p class="font-body-md text-body-md text-on-surface-variant">Register as a student to access the system.</p>
                </div>
                
                <!-- Register Form -->
                <form class="space-y-sm" onsubmit={handleRegister}>
                    
                    <!-- Name Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="name">Full Name</label>
                        <input 
                            class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 {form.errors.name ? 'border-error focus:border-error' : ''}" 
                            id="name" 
                            placeholder="e.g. John Doe" 
                            required 
                            type="text"
                            bind:value={form.name}
                        />
                        {#if form.errors.name}
                            <p class="text-error text-xs mt-1">{form.errors.name}</p>
                        {/if}
                    </div>

                    <!-- NPM Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="npm">NPM (Nomor Pokok Mahasiswa)</label>
                        <input 
                            class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 {form.errors.npm ? 'border-error focus:border-error' : ''}" 
                            id="npm" 
                            placeholder="Your NPM Number" 
                            required 
                            type="text"
                            bind:value={form.npm}
                        />
                        {#if form.errors.npm}
                            <p class="text-error text-xs mt-1">{form.errors.npm}</p>
                        {/if}
                    </div>

                    <!-- Email Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="email">Email</label>
                        <input 
                            class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 {form.errors.email ? 'border-error focus:border-error' : ''}" 
                            id="email" 
                            placeholder="Enter your email address" 
                            required 
                            type="email"
                            bind:value={form.email}
                        />
                        {#if form.errors.email}
                            <p class="text-error text-xs mt-1">{form.errors.email}</p>
                        {/if}
                    </div>
                    
                    <!-- Password Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="password">Password</label>
                        <div class="relative">
                            <input 
                                class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 pr-10 {form.errors.password ? 'border-error focus:border-error' : ''}" 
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
                                    <EyeOff size={18} strokeWidth={1.5} />
                                {:else}
                                    <Eye size={18} strokeWidth={1.5} />
                                {/if}
                            </button>
                        </div>
                        {#if form.errors.password}
                            <p class="text-error text-xs mt-1">{form.errors.password}</p>
                        {/if}
                    </div>

                    <!-- Confirm Password Field -->
                    <div>
                        <label class="block font-label-sm text-label-sm text-on-surface mb-xs" for="password_confirmation">Confirm Password</label>
                        <div class="relative">
                            <input 
                                class="w-full bg-surface-container-lowest border border-outline-variant rounded px-sm py-xs font-body-md text-body-md text-on-surface focus:outline-none focus:border-2 focus:border-primary transition-colors placeholder:text-on-surface-variant/60 pr-10" 
                                id="password_confirmation" 
                                placeholder="••••••••" 
                                required 
                                type={showConfirmPassword ? "text" : "password"}
                                bind:value={form.password_confirmation}
                            />
                            <button 
                                aria-label="Toggle confirm password visibility" 
                                class="absolute inset-y-0 right-0 flex items-center pr-sm text-on-surface-variant hover:text-primary transition-colors" 
                                type="button"
                                onclick={toggleConfirmPassword}
                            >
                                {#if showConfirmPassword}
                                    <EyeOff size={18} strokeWidth={1.5} />
                                {:else}
                                    <Eye size={18} strokeWidth={1.5} />
                                {/if}
                            </button>
                        </div>
                    </div>
                    
                    <!-- Action Area -->
                    <div class="pt-sm">
                        <button 
                            class="w-full bg-primary text-on-primary font-label-sm text-label-sm py-sm px-md rounded hover:bg-primary-container transition-colors shadow-[0px_4px_12px_rgba(27,58,107,0.08)] flex justify-center items-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed" 
                            type="submit"
                            disabled={form.processing}
                        >
                            <span>{form.processing ? 'Creating...' : 'Register'}</span>
                            <ArrowRight size={18} strokeWidth={2} />
                        </button>
                    </div>
                </form>
            </div>
            
            <!-- Footer Links -->
            <div class="mt-lg text-center">
                <p class="font-label-sm text-label-sm text-on-surface-variant">
                    Already have an account? 
                    <a class="text-primary hover:underline ml-1 font-semibold" href="/login">Sign In Instead</a>
                </p>
            </div>
        </div>
    </div>
</div>
