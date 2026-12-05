// An optional Ghostty custom shader for the POI themes: a soft glow around bright text, the way text
// bleeds on an old phosphor screen. Turn it on with: custom-shader = <path to this file>
// 24 samples spread over a disc of about 6 pixels; only bright pixels add to the glow.
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = fragCoord / iResolution.xy;
    vec4 base = texture(iChannel0, uv);
    vec3 glow = vec3(0.0);
    float total = 0.0;
    for (int i = 0; i < 24; i++) {
        float r = sqrt((float(i) + 0.5) / 24.0) * 6.0;
        float a = float(i) * 2.39996;
        vec3 c = texture(iChannel0, uv + vec2(cos(a), sin(a)) * r / iResolution.xy).rgb;
        float w = 1.0 - r / 7.0;
        glow += c * smoothstep(0.35, 0.9, dot(c, vec3(0.299, 0.587, 0.114))) * w;
        total += w;
    }
    fragColor = vec4(base.rgb + glow / total * 0.42, base.a);
}
