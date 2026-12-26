// Ordered study units. Each topic contains intuition, a quantitative model, and a design application.
const COURSE = [];
COURSE.push({
 "title": "Equilibrium, loads and material response",
 "goal": "Start with the whole assembly. Isolate a body, identify how it carries load, then connect the internal forces to stress and strain.",
 "topics": [
  [
   "Forces, moments and equilibrium",
   "A force can translate a body. A force whose line of action misses the pivot also turns it. A couple consists of opposite forces separated by a distance and can turn a body even with zero net force.",
   "ΣFx = ΣFy = ΣMz = 0 in planar statics. Moment magnitude M = Fd⊥, where d⊥ is perpendicular distance in metres and F is in newtons. A planar pin supplies two forces, a frictionless roller one normal force, and a fixed support two forces plus a moment.",
   "Draw the body alone. Put a 300 N load 0.25 m along a 1 m simply supported beam. Moments about the left pin give the right reaction as 300 × 0.25 / 1 = 75 N. Vertical balance leaves 225 N at the nearer support."
  ],
  [
   "Loading types and load paths",
   "Follow the applied load through each physical interface to ground. A cut exposes internal axial force, transverse shear, bending moment and torque. The same part may carry all four.",
   "Axial force acts along the member. Transverse force acts across it. A bending moment curves its axis, while torque twists it about its axis. Each connection transmits only the force or moment its constraints permit.",
   "Trace payload → link → joint bearings → housing → frame. Moving a bearing toward an overhung wheel shortens the bending arm even if wheel force stays unchanged."
  ],
  [
   "Normal stress, shear stress and strain",
   "Stress describes internal force intensity. Strain describes deformation relative to original dimensions. A slender tension rod develops normal stress across a cut, while a pin in a clevis carries shear across its shear planes.",
   "σavg = F/A and τavg = V/A. With N and mm² the result is MPa. ε = ΔL/L₀ is dimensionless. Small shear strain γ ≈ lateral shift / layer height in radians.",
   "A 5,000 N load on 100 mm² produces 50 MPa. A 200 mm gauge length stretching 0.05 mm has strain 0.00025, or 250 microstrain. Resolve how many pin shear planes actually share a load before dividing by area."
  ],
  [
   "Hooke's law and elastic constants",
   "Elastic strain recovers on unloading. In a linear elastic region, doubling stress doubles strain. Pulling a typical rod also makes it thinner. Volumetric compression and angular distortion are different responses.",
   "σ = Eε, τ = Gγ, ν = −εlateral/εaxial. For an isotropic linear solid G = E/[2(1+ν)] and bulk modulus K = E/[3(1−2ν)]. E, G and K all have pressure units.",
   "Steel at 100 MPa with E = 200,000 MPa has strain 0.0005. At ν = 0.30 the lateral strain is −0.00015. Check material direction before applying isotropic relations to a printed or laminated part."
  ],
  [
   "Reading a stress–strain curve",
   "Follow a tensile test from initial elastic slope through yield, plastic flow, maximum engineering stress and fracture. Unloading after yield leaves a permanent strain. A 0.2% offset yield line runs parallel to the elastic slope where yield is gradual.",
   "E is the initial slope. Yield strength marks the chosen onset of plastic flow. Ultimate tensile strength is maximum force divided by original area. Ductility can be reported as elongation at break. Area under the curve to fracture is tensile toughness in J/m³.",
   "A harder steel grade can raise yield strength while barely changing elastic modulus. For a camera that loses alignment elastically, changing beam depth may be more effective than changing grade."
  ]
 ],
 "problems": [
  [
   "A 600 mm shelf has a pin at the left and a roller at the right. A 120 N load acts 150 mm from the left. Find both reactions.",
   "Isolate the shelf. Assume negligible self-weight and a horizontal supporting surface.",
   "Take moments about the pin: RB × 600 = 120 × 150, so RB = 30 N. Sum vertical forces: RA = 120 − 30 = 90 N. Both reactions act upward. Horizontal reaction is zero."
  ],
  [
   "Two identical plates pull on a 5 mm pin in ideal double shear with a total load of 1,000 N. Find the average shear stress and name a second check.",
   "Sketch the two cut planes and use the circular cross-section on each.",
   "One area = π × 5² / 4 = 19.63 mm². Average shear = 1,000 / (2 × 19.63) = 25.5 MPa. Check local bearing pressure on each plate using its transmitted force and projected pin area."
  ]
 ]
});
COURSE.push({
 "title": "Section geometry, deformation and internal loads",
 "goal": "Move from the support reactions to the response inside a member. Choose the section property that corresponds to stretching, bending or twisting.",
 "topics": [
  [
   "Cross-sectional properties",
   "Area counts all material equally. The second moment of area weights material by squared distance from a chosen bending axis. The polar moment weights distance from the twist axis. Sketch the axis before selecting a formula.",
   "For rectangle width b and bending depth h, I = bh³/12. For a circular tube, I = π(D⁴−d⁴)/64 and J = 2I about its central axis. Units are length⁴. For an offset parallel bending axis, I = Icentroid + As².",
   "Rotating a 10 × 30 mm rectangle changes I by a factor of nine. Material near a beam’s outer surfaces carries bending efficiently. Its web transfers shear and helps maintain the flange separation."
  ],
  [
   "Axial loading and compatibility",
   "The same axial force passes through segments connected in series in the absence of intermediate loads. Their elongations add. Parallel members between rigid plates share elongation and carry force according to stiffness.",
   "ΔL = FL/(AE) for a uniform elastic bar. Axial stiffness k = AE/L. Sum FL/(AE) over stepped segments using the force, area and modulus of each segment.",
   "A 500 mm steel tie with area 50 mm² under 2 kN stretches 2,000 × 500 / (50 × 200,000) = 0.10 mm. The smaller section of a stepped tie usually carries higher stress even though the force is the same."
  ],
  [
   "Shear-force and bending-moment diagrams",
   "Solve reactions first. Walk along the span making cuts. Shear tracks accumulated transverse load. Moment accumulates shear. A point force makes shear jump, and a concentrated couple makes moment jump.",
   "Using positive sagging moment and downward distributed load w, dV/dx = −w and dM/dx = V. Constant w gives linear V and quadratic M. A smooth interior maximum of M occurs at V = 0.",
   "For a simply supported beam with a centered point force P, reactions are P/2. Shear switches sign at midspan. The moment diagram rises linearly then falls, reaching PL/4 directly under the load."
  ],
  [
   "Bending stress, slope and deflection",
   "Fibers on opposite sides of a bent beam stretch and shorten. At the neutral axis the longitudinal bending stress is zero in pure bending. Peak stress and peak travel can occur at different locations.",
   "σx = −My/I, with y measured from the neutral axis. Elastic curvature magnitude = M/(EI). For a slender prismatic cantilever with end force P, tip travel δ = PL³/(3EI). For a simply supported beam with a central load, δmid = PL³/(48EI).",
   "A rigidly clamped bracket has its largest bending moment at the wall and largest deflection at the free end. Check pointing tolerance separately from yield. Short, deep beams may require shear deformation in the model."
  ],
  [
   "Torsion and shaft twist",
   "An applied torque twists successive shaft sections relative to one another. For a circular elastic shaft, surface shear stress grows linearly from zero at the axis to its maximum at the outer radius.",
   "τ = Tr/J and φ = TL/(GJ). Use torque T in N·mm, radius r and length L in mm, G in MPa and J in mm⁴. Twist φ is in radians. Noncircular sections require a different torsion model.",
   "A larger hollow shaft can have favorable stiffness at equal mass. With fixed outer diameter, removing the core reduces absolute stiffness. Check package clearance, local wall stability and shaft attachments."
  ]
 ],
 "problems": [
  [
   "Compare two 200 mm cantilevers under identical end loads. One is 10 mm wide × 20 mm deep. The other is rotated 90°. Which deflects more, and by how much?",
   "Keep load, length, material and support fixed. Only the section property changes.",
   "Deep section I = 10 × 20³/12 = 6,667 mm⁴. Shallow section I = 20 × 10³/12 = 1,667 mm⁴. Deflection varies as 1/I, so the shallow orientation deflects four times as much."
  ],
  [
   "A solid 10 mm shaft transmits 2 N·m over 100 mm. Estimate surface shear and twist for G = 80,000 MPa.",
   "Convert torque to N·mm and calculate J for a solid circle.",
   "J = π × 10⁴/32 = 981.7 mm⁴. Surface shear = 2,000 × 5/981.7 = 10.2 MPa. Twist = 2,000 × 100/(80,000 × 981.7) = 0.00255 rad, about 0.146°."
  ]
 ]
});
COURSE.push({
 "title": "Combined loading, failure limits and design margins",
 "goal": "Check the most highly loaded material point, then compare yielding, instability and serviceability before changing a design.",
 "topics": [
  [
   "Combined loading",
   "Real shafts can bend while transmitting torque. Resolve the axial, bending and shear stresses at a named material point. In linear elasticity like stress components can be superposed algebraically.",
   "At a beam surface σx = F/A − My/I. Add the appropriate torsional shear Tr/J as a separate component. Maintain signs and evaluate each potentially critical surface.",
   "Axial tension can reinforce bending tension on one face while relieving compression on the other. Combining maximum stresses from different locations can describe a fictitious material point."
  ],
  [
   "Principal stresses and Mohr’s circle",
   "Changing the orientation of a cut changes the normal and shear components on that plane. Principal planes have zero shear. Mohr’s circle summarizes all in-plane orientations of one stress state.",
   "Center C = (σx + σy)/2. Radius R = √[((σx − σy)/2)² + τxy²]. In-plane principal stresses are C ± R. A physical rotation θ corresponds to an angle of 2θ on the circle. In plane stress include σz = 0 when ranking all three principal stresses.",
   "For σx = 60 MPa, σy = 0 and τxy = 40 MPa, C = 30 and R = 50 MPa. Principal values are 80 and −20 MPa in plane. Maximum in-plane shear is 50 MPa."
  ],
  [
   "Von Mises and Tresca yielding",
   "Ductile metals can yield under combinations of normal and shear stress. Equivalent stress compares that combination with uniaxial yield data. These are onset-of-yield models for suitable materials.",
   "In plane stress, σVM = √(σx² − σxσy + σy² + 3τxy²). Tresca equivalent stress is largest minus smallest of the three principal stresses. Compare each with yield strength Sy.",
   "For the 60 MPa normal and 40 MPa shear state, von Mises gives 91.7 MPa and Tresca gives 100 MPa. A brittle fracture, crack growth or column instability needs its own criterion."
  ],
  [
   "Stress concentrations",
   "Force flow bends around holes, grooves, threads and changes of section. Stress can be much higher at a small root radius than the nominal beam or shaft model predicts.",
   "Kt = local elastic peak stress / specified nominal stress. Choose a Kt for the actual geometry, load and nominal-area convention. Fatigue notch sensitivity can give a different effective Kf.",
   "Increase a shoulder fillet, smooth the transition or move the feature away from peak moment. Check mating-part clearance. Do not multiply a resolved local fillet stress by Kt again."
  ],
  [
   "Elastic buckling",
   "A slender compressed member can bow sideways under a load far below its axial yield capacity. Once it bows, the axial load produces an additional bending moment.",
   "Pcr = π²EImin/(KL)². Effective-length factor K is 1 for pin–pin, 2 for fixed–free and 0.5 for ideal fixed–fixed. Slenderness = KL/√(Imin/A). Euler assumes an initially straight, slender elastic column with ideal ends and axial load.",
   "A brace halving effective length ideally quadruples buckling load. Confirm the brace actually restrains the weak direction. Eccentricity, compliant fixtures and inelastic response reduce the usefulness of the ideal limit."
  ],
  [
   "Factors of safety",
   "A margin names a specific failure threshold and load case. A yield margin cannot tell you whether a part is too flexible or whether a fatigue crack will grow.",
   "For ductile yielding n = Sy/σVM. For elastic buckling n = Pcr/Papplied. Under proportional linear loading these ratios estimate load multipliers. Compare strength with the appropriate material condition and environment.",
   "If Sy = 240 MPa and σVM = 80 MPa, ny = 3. A tip that moves 0.8 mm against a 0.5 mm limit still fails the displacement requirement. Record both decisions."
  ],
  [
   "Strength and stiffness per mass",
   "First identify the governing requirement. Reducing span changes the load path. Increasing section depth puts more material far from the neutral axis. Material choice affects weight, modulus and allowable stress differently.",
   "For a rectangular beam at fixed width, mass ∝ h, bending stress ∝ 1/h² and deflection ∝ 1/h³ under the same end load and span. Specific modulus E/ρ is useful for axial stiffness screening.",
   "For lightweight structures, compare designs at equal mass or equal envelope and state which you hold fixed. A deep open section may gain bending stiffness yet twist easily. Check lateral stability, joining and manufacturability."
  ]
 ],
 "problems": [
  [
   "A shaft surface carries 80 MPa tension and 30 MPa shear. Estimate the von Mises yield margin for Sy = 250 MPa.",
   "Treat the other in-plane normal stress as zero. Use stresses at the same point.",
   "σVM = √(80² + 3 × 30²) = √9,100 = 95.4 MPa. Yield factor = 250/95.4 = 2.62. Check a separate cyclic stress history if the shaft rotates under bending."
  ],
  [
   "A pinned strut has ideal Pcr = 4 kN and operates at 1 kN. Change it to fixed–free at the same length. What margin remains?",
   "Compare effective lengths before substituting material properties.",
   "K doubles from 1 to 2. Critical load scales with 1/K², so it drops to 1 kN. The ideal buckling factor becomes 1. Real eccentricity or flexibility leaves no dependable reserve."
  ]
 ]
});
COURSE.push({
 "title": "Material selection and service environment",
 "goal": "Translate what the part must do into material properties, then consider how the manufacturing route changes those properties.",
 "topics": [
  [
   "Requirements and screening",
   "Start with the part’s function, load history, temperature, size and environment. Separate mandatory limits from competing objectives such as minimum mass and cost. Rank feasible material–process pairs.",
   "For axial stiffness use EA/L. For axial yielding use SyA. At a given length and mass, E/ρ and Sy/ρ help compare candidates. Bending rankings depend on whether section dimensions can change.",
   "For a compact bearing seat the envelope may force a stiff metallic housing. For a wearable shell, hand comfort, toughness, print orientation and repeatable fit can outweigh nominal tensile strength."
  ],
  [
   "Metals and alloy condition",
   "Steels offer high modulus in tight spaces. Aluminum alloys offer lower density and good machinability. Stainless choices trade corrosion resistance against cost, galling and grade-dependent strength. Titanium alloys offer high specific strength at higher machining cost.",
   "Typical steel modulus is about 200 GPa and aluminum about 70 GPa. Strength is much more dependent on alloy and heat treatment. Specify grade and temper before selecting an allowable.",
   "Replacing an aluminum link with steel at identical geometry roughly triples both bending stiffness and mass. Enlarging an aluminum section may be attractive if packaging permits."
  ],
  [
   "Polymers and composites",
   "Polymers can integrate complex shapes but stiffness and dimensions depend on time, temperature and moisture. Laminates carry load most efficiently along fibers. Through-thickness loading and inserts can govern joints.",
   "Separate coupon direction, process and conditioning when comparing data. A printed tensile coupon loaded along roads may be much stronger than an interlayer joint. Use measured properties along the actual service direction.",
   "Use a metal insert where repeated servicing wears a polymer thread. Check whether the insert or its surrounding polymer creeps under preload over time."
  ],
  [
   "Thermal expansion and corrosion",
   "Dissimilar materials expand by different amounts. If a joint prevents that movement, thermal strain becomes mechanical stress. Moist electrical contact between dissimilar metals can also drive galvanic attack.",
   "Free growth ΔL = αLΔT. Fully restrained linear uniaxial stress σ = −EαΔT for heating. In a real joint the members share load through their stiffnesses.",
   "A steel shaft in an aluminum housing can change bearing clearance as it warms. Calculate diameter changes before choosing a fit. For a wet joint, inspect coatings, drainage and electrical isolation."
  ]
 ],
 "problems": [
  [
   "A free 200 mm aluminum rail warms by 40 K. Estimate growth with α = 23 × 10⁻⁶/K. A parallel steel reference has α = 12 × 10⁻⁶/K. Find differential growth.",
   "Use the same temperature change and original length for each rail.",
   "Aluminum grows 23 × 10⁻⁶ × 200 × 40 = 0.184 mm. Steel grows 0.096 mm. Relative movement is 0.088 mm. Restraining it would require a joint-stiffness model."
  ],
  [
   "A machined polymer prototype fits perfectly at room temperature. What tests would support using it as a permanent bearing carrier?",
   "Consider sustained load and environment as well as initial size.",
   "Measure bore geometry and bearing retention under operating temperature, humidity and sustained load. Repeat after cycling and unloading to distinguish reversible thermal movement from creep or permanent damage."
  ]
 ]
});
COURSE.push({
 "title": "Yield, fatigue and fracture",
 "goal": "Learn how a load history and a flaw change the meaning of a strength number.",
 "topics": [
  [
   "Ductile and brittle response",
   "Ductile overload often leaves necking or a permanent bend. Brittle fracture can occur with little visible plastic strain. Temperature, rate, thickness and flaws affect which behavior occurs.",
   "Check equivalent stress against a suitable yield strength for ductile onset. For a brittle material examine tensile principal stress and relevant fracture data. Tensile toughness and fracture toughness describe different experiments.",
   "Preserve the fracture surface. A final overloaded ligament can coexist with an earlier fatigue region, so its appearance alone cannot establish the initial cause."
  ],
  [
   "Fatigue cycles and S–N data",
   "Repeated stress can initiate small cracks at surface flaws. In high-cycle fatigue most deformation is elastic. At larger cyclic plastic strains use strain-life methods. Service life depends on amplitude, mean, environment and finish.",
   "σa = (σmax − σmin)/2 and σm = (σmax + σmin)/2. An S–N curve relates stress amplitude to cycles at defined conditions. Use a fatigue strength at a specified life if an endurance limit is unavailable.",
   "A rotating shaft under a constant transverse force can see fully reversed bending at a surface fiber. Count material stress cycles, which may differ from actuator cycles."
  ],
  [
   "Mean stress corrections",
   "Tensile mean stress generally reduces the alternating stress a part can sustain. The Goodman relation approximates a straight-line interaction between alternating strength and ultimate strength.",
   "Modified Goodman utilization u = σa/Se + σm/Sut for a tensile mean and appropriate corrected fatigue strength Se. For proportional loading n = 1/u. Soderberg substitutes yield strength for Sut. Also check peak yield.",
   "A local alternating stress from a notch-resolved model already includes geometric concentration. Applying a fatigue factor again without checking its basis can double-count the notch."
  ],
  [
   "Crack size and propagation",
   "Uncracked strength data address a different question than the stability of a known flaw. A crack concentrates the driving force near its tip. Repeated loads can grow it until an ordinary peak load causes final fracture.",
   "Mode-I K = Yσ√(πa), with stress in MPa, crack dimension a in m, and K in MPa√m. Use the geometry-specific Y and applicable toughness. Linear-elastic fracture mechanics assumes a small plastic zone relative to relevant dimensions.",
   "At constant stress and nearly constant geometry factor, quadrupling crack size doubles K. Inspect the highly stressed accessible surfaces and compare detectable crack size with an allowable size."
  ]
 ],
 "problems": [
  [
   "Local stress ranges from 10 to 110 MPa. Use Se = 150 MPa, Sut = 450 MPa and Sy = 240 MPa. Compare Goodman and peak-yield margins.",
   "Separate mean and amplitude before comparing limits.",
   "Mean = 60 MPa, amplitude = 50 MPa. Goodman utilization = 50/150 + 60/450 = 0.467, so n ≈ 2.14. Peak yield n = 240/110 = 2.18. Fatigue narrowly governs this screen."
  ],
  [
   "Two otherwise identical components have cracks of 1 mm and 4 mm at the same remote stress. Which has the higher driving force? What assumption matters?",
   "Compare square roots and consider finite geometry.",
   "K for the 4 mm crack is twice that for the 1 mm crack if Y is unchanged. A crack approaching a free edge or the remaining ligament can change Y and invalidate that simple ratio."
  ]
 ]
});
COURSE.push({
 "title": "Wear, time-dependent failure and diagnosis",
 "goal": "Use evidence to separate a symptom from its cause and design a test that could disprove your explanation.",
 "topics": [
  [
   "Creep and stress relaxation",
   "Under sustained stress a material can accumulate strain with time. At fixed strain the stress can instead decrease. Polymers can show both behaviors near ordinary operating temperatures.",
   "A constant-load dimensional test measures creep. A fixed-displacement clamp-force test measures relaxation. Control temperature and conditioning throughout the test.",
   "A polymer enclosure can keep its shape well enough to look acceptable while gasket clamp force falls. Monitor force or leakage over a dwell representative of use."
  ],
  [
   "Wear, friction and contact",
   "Sliding can remove material by abrasion, adhesion or fatigue. Fretting occurs under small repeated relative motion. Increasing hardness may help one surface while accelerating damage to the mating part.",
   "Average projected bearing pressure p = F/(dt) for a transversely loaded pin of diameter d and engagement t. For a sliding bushing also compare p × sliding speed with manufacturer limits.",
   "An edge-localized polished band suggests misalignment or partial engagement. Measure alignment and engagement before prescribing a new material."
  ],
  [
   "FMEA and competing failure modes",
   "Start with the intended function, write how it can fail and follow the effect up to the system. Then identify causes, prevention and detection. Severity can justify action even when occurrence is uncertain.",
   "Rank limits under the same load cases. Compare peak yield, fatigue life, buckling and functional travel using each mechanism’s criterion. Document which uncertain input could reverse the decision.",
   "A module lock can indicate engaged while only partly seated. An independent travel sensor and loaded reversal test check an effect that a commanded servo angle can miss."
  ],
  [
   "Root-cause testing",
   "Preserve failed and intact samples, collect load history and assembly sequence, and propose competing explanations. A good diagnostic test gives different expected results under the two explanations.",
   "Vary one factor or deliberately block known variation. Measure the intermediate quantity that connects cause to failure, such as contact pressure pattern, local strain or engagement travel.",
   "If remounting changes wear location, compare fixture alignment before blaming alloy. After a fix, repeat the original duty cycle and inspect both function and damage."
  ]
 ],
 "problems": [
  [
   "A 400 N pin load acts over 8 mm diameter and 5 mm engagement. Wear reduces effective engagement to 2 mm. Find both nominal pressures.",
   "Use projected contact area rather than circular shear area.",
   "Initial p = 400/(8 × 5) = 10 MPa. Reduced engagement gives 400/(8 × 2) = 25 MPa. The 2.5-fold rise supports an engagement check; peak edge pressure may be larger."
  ],
  [
   "A clamped polymer part loses force overnight. How would you distinguish relaxation from a screw backing out?",
   "Observe both rotation and load at controlled temperature.",
   "Mark screw position and instrument clamp force. Measure force at fixed displacement with rotation prevented, then compare with an assembly allowed to loosen under vibration. A falling force with stationary screw supports relaxation or local seating; inspect interfaces to separate those."
  ]
 ]
});
COURSE.push({
 "title": "Motion, inertia, work and impact",
 "goal": "Choose a force, energy or momentum balance based on which quantities you can measure.",
 "topics": [
  [
   "Translation and rotation",
   "Velocity describes rate of position change. Acceleration can come from changing speed or direction. A rigid link rotating at constant speed still accelerates points toward its axis.",
   "ΣF = maCOM. For rotation about a fixed principal axis, ΣT = Iα. A point at radius r has tangential acceleration αr and inward acceleration ω²r. Angular speed must be in rad/s.",
   "During a robot stop, draw the moving payload separately. A force measured at its mount can include gravity as well as the acceleration needed to stop it."
  ],
  [
   "Mass moment of inertia",
   "Mass far from an axis resists angular acceleration strongly. The same mass can have very different inertia depending on its distribution and the chosen axis.",
   "I = ∫r²dm in kg·m². Solid disk about its axis: I = mR²/2. Thin rim: I = mR². For a parallel axis a distance s from the center of mass, I = ICOM + ms².",
   "A rim-weighted flywheel stores more energy at a given speed than a solid disk of the same mass and outer radius. Its motor must also deliver a larger acceleration torque."
  ],
  [
   "Work, energy and power",
   "A force acting through displacement transfers energy. A constraint force can carry load yet do zero work when its point of application has no velocity along that force.",
   "W = ∫F·dx, rotational work = ∫T dθ, kinetic energy = mvCOM²/2 + ICOMω²/2. Instantaneous mechanical power P = F·v or Tω. Include potential energy and dissipation.",
   "A carriage stopped over a known distance is an energy problem. Kinetic energy divided by stopping distance gives mean resisting force over distance when other work is negligible."
  ],
  [
   "Momentum, impulse and shock",
   "A short impact can produce much greater force than a static weight. Stopping time controls the mean force over time, while contact stiffness and pulse shape influence the peak.",
   "∫Fnet dt = Δ(mv). Under constant effective stiffness k, an ideal undamped stop stores kx²/2. Energy gives peak compression, and kx then gives peak spring force.",
   "A sensor with a slow sampling rate may miss a narrow force peak while giving a reasonable integrated impulse. Compare pulse duration with sensor bandwidth."
  ]
 ],
 "problems": [
  [
   "A 0.4 kg solid disk of radius 0.10 m accelerates from rest to 100 rad/s in 0.5 s. Find inertia, acceleration torque and final energy.",
   "Use the disk’s center axis and neglect losses.",
   "I = 0.4 × 0.10²/2 = 0.002 kg·m². α = 100/0.5 = 200 rad/s². T = 0.40 N·m. Final energy = 0.002 × 100²/2 = 10 J."
  ],
  [
   "A 3 kg carriage traveling at 2 m/s stops over 12 mm. Estimate mean resisting force over distance. Can you recover peak force?",
   "Convert millimetres to metres before dividing energy by distance.",
   "Energy = 3 × 2²/2 = 6 J. Mean force = 6/0.012 = 500 N opposite motion. Peak depends on force versus travel; a linear spring starting unloaded would reach 1,000 N."
  ]
 ]
});
COURSE.push({
 "title": "Natural frequency and damping",
 "goal": "Understand how structures store and dissipate energy after a disturbance.",
 "topics": [
  [
   "The single-mode model",
   "A mass stores kinetic energy and a spring stores potential energy. A damper dissipates energy. A distributed structure often behaves like one effective mass and spring near an isolated mode.",
   "mẍ + cẋ + kx = F(t), with m in kg, c in N·s/m and k in N/m. Measure x from static equilibrium so a constant gravitational load is already balanced.",
   "Estimate k from a static force–travel measurement in the direction of the motion. Use participating mass in that mode. Total assembly mass may be a poor approximation."
  ],
  [
   "Free response and natural frequency",
   "Release a displaced mass. It passes equilibrium because it has velocity and returns as spring force grows. Frequency depends on the competition between restoring stiffness and inertia.",
   "ωn = √(k/m) in rad/s. fn = ωn/(2π) in Hz. For light damping the observed ring frequency is close to fn. Doubling stiffness raises fn by √2.",
   "If a redesign adds mass and stiffens a bracket, the frequency ratio is √[(knew/kold)/(mnew/mold)]. A thicker part does not automatically change frequency by the stiffness ratio alone."
  ],
  [
   "Damping and decay",
   "Light damping produces oscillations whose envelope decays. Critical damping is the boundary between oscillatory and nonoscillatory free response in the linear viscous model.",
   "ccrit = 2√(km), ζ = c/ccrit and ωd = ωn√(1−ζ²) for ζ < 1. For peaks N cycles apart, log decrement = ln(x₀/xN)/N, approximately 2πζ for light damping.",
   "Measure peak amplitudes in a ring-down about the equilibrium level. A response that changes shape with impact strength may involve friction, backlash or multiple modes."
  ]
 ],
 "problems": [
  [
   "A 4 kg mount deflects 1 mm under an added 40 N. Estimate stiffness and natural frequency if that 4 kg is its effective mass.",
   "Use incremental load and displacement along the vibration direction.",
   "k = 40/0.001 = 40,000 N/m. ωn = √(40,000/4) = 100 rad/s. fn = 100/(2π) = 15.9 Hz."
  ],
  [
   "Ring-down amplitude falls from 8 mm to 4 mm over five cycles. Estimate light damping ratio.",
   "Use the natural logarithm and divide by the number of cycles.",
   "Log decrement = ln(2)/5 = 0.139. ζ ≈ 0.139/(2π) = 0.022, about 2.2%. Check that peak spacing and decay look consistent with one mode."
  ]
 ]
});
COURSE.push({
 "title": "Forced vibration, isolation and modal tests",
 "goal": "Separate the excitation source from the structure that transmits and amplifies it.",
 "topics": [
  [
   "Harmonic forcing and resonance",
   "A periodic force adds energy each cycle. Near a structural mode the timing can sustain a large response. Free vibration dies away, while forced vibration persists as long as the excitation continues.",
   "For a fixed-base force-driven oscillator, X/(F₀/k) = 1/√[(1−r²)²+(2ζr)²], with r = f/fn. At r = 1 this becomes 1/(2ζ).",
   "During a run-up the motor’s forcing order follows speed. A response peak where that order crosses a stationary structural mode suggests resonance. Check phase and direction as well as amplitude."
  ],
  [
   "Isolation and transmitted motion",
   "Isolation inserts compliance between an excitation and a sensitive component. A soft mount lowers natural frequency but needs travel under static and transient loads.",
   "For base motion, absolute motion transmissibility is √[1+(2ζr)²]/√[(1−r²)²+(2ζr)²]. Isolation starts above r = √2 in this ideal model. Higher damping suppresses the resonance peak but can worsen high-frequency transmission.",
   "Check startup and coast-down as well as normal speed. A system with excellent high-speed isolation can hit stops while crossing its mounted mode."
  ],
  [
   "Rotating imbalance and modal diagnosis",
   "An eccentric rotating mass produces radial forcing once per revolution. A flexible structure has multiple natural modes with distinct shapes. Sensor and excitation placement determine which modes you can observe.",
   "Fu = meω² for eccentric mass m at offset e. Frequency in Hz = rpm/60 for the 1× order. Twice-per-turn features appear at twice that frequency. A mode’s eigenvector has arbitrary amplitude.",
   "Compare tachometer-synchronized response, stationary impact data and behavior after adding a known mass. Move the sensor away from a possible mode-shape node before concluding a predicted mode is absent."
  ]
 ],
 "problems": [
  [
   "A 3,000 rpm motor has 2 g excess mass at a 5 mm radius. What frequency and force amplitude do you expect?",
   "Convert grams and millimetres to SI, then rpm to radians per second.",
   "Frequency = 3,000/60 = 50 Hz. ω = 2π × 50 ≈ 314 rad/s. Fu = 0.002 × 0.005 × 314² ≈ 0.99 N. Structure response still depends on its frequency response."
  ],
  [
   "A 30 Hz disturbance reaches a camera on a mount with fn = 25 Hz. Will a linear base isolator attenuate absolute motion? What fn is needed to start isolation?",
   "Compare frequency ratio with √2.",
   "r = 30/25 = 1.2, below √2, so motion is amplified. For onset of isolation fn must be below 30/√2 ≈ 21.2 Hz. Check sag, damping and available travel before softening the mount."
  ]
 ]
});
COURSE.push({
 "title": "Power transmission and mechanism selection",
 "goal": "Trace speed, torque and reaction loads from actuator to load. Select a mechanism that can deliver the required motion over its whole travel.",
 "topics": [
  [
   "Gear ratios and mesh forces",
   "External gear pairs change speed, torque and direction. Multiple stages multiply ratios. Spur and helical gears usually connect parallel shafts. Bevel gears redirect rotation between intersecting axes.",
   "G = ωin/ωout = zout/zin for a single pair using tooth counts and speed magnitudes. Tout ≈ ηGTin. Tangential mesh force Ft = T/rpitch. A spur gear adds radial separating force Ft tanψ for pressure angle ψ.",
   "Helical teeth engage progressively but add axial thrust. Select bearings that react that thrust in both directions if the drive reverses. Mesh backlash and housing deflection affect positioning."
  ],
  [
   "Belts, chains and friction drives",
   "Belts span large distances without a lubricated mesh. A toothed belt provides positive timing. Chain drives transmit considerable load but need tension control and lubrication. Friction drives can slip under overload.",
   "Pulley torque T = (Ftight − Fslack)r. Bearing load depends on the vector sum of span tensions. Raising both tensions can increase bearing load without increasing transmitted torque.",
   "Choose a belt for a remote actuator if compliance is acceptable. Check wrap, engaged teeth, pretension and center-distance adjustment. For precise reversal, measure load-side lost motion."
  ],
  [
   "Screws, guides and linkages",
   "A screw converts rotary motion into translation. Sliding lead screws can suit low-cost intermittent drives. Recirculating ball screws reduce friction and often backdrive. Guides carry side loads and carriage moments.",
   "v = lead × rev/s. Lifting torque T ≈ F × lead/(2πη) with lead in m/rev. In a linkage, use virtual work T dθ ≈ F dx ideally. Mechanical advantage varies with pose.",
   "Support a vertical carriage on guides and give its screw an axial thrust bearing. Check screw buckling and power-off holding. Near a linkage dead center, high theoretical force can coexist with poor controllability and high joint loads."
  ],
  [
   "Springs, clutches and brakes",
   "A spring stores recoverable energy. A clutch couples rotating members. A brake dissipates energy or holds a stationary load. Slip torque and thermal duty are separate design limits.",
   "Linear spring F = kx and U = kx²/2. A friction interface provides torque on the order of μNrmean per active face, with normal force N. A stop from speed ω dissipates Iω²/2 if no other energy path exists.",
   "Choose a spring for travel, stress and cycle life, leaving room before coil bind. Size a brake for repeated-stop heating as well as static holding torque. Specify what happens when power disappears."
  ]
 ],
 "problems": [
  [
   "A 5 mm lead screw raises 300 N at 0.05 m/s with efficiency 0.8. Find required speed and steady torque.",
   "One revolution advances the load 0.005 m. Compare mechanical input and output power.",
   "Speed = 0.05/0.005 = 10 rev/s = 600 rpm. T = 300 × 0.005/(2π × 0.8) = 0.298 N·m. Input power ≈ 18.75 W and output is 15 W."
  ],
  [
   "A 40 mm pitch-radius pulley sees parallel belt spans at 160 N and 60 N. Determine torque and approximate bearing load from the belt.",
   "Tension difference drives rotation; both spans pull toward the other pulley.",
   "T = (160 − 60) × 0.040 = 4 N·m. With the two forces approximately parallel the shaft sees 160 + 60 = 220 N radial load before other loads."
  ]
 ]
});
COURSE.push({
 "title": "Shafts, bearings and interfaces",
 "goal": "Locate the rotating member, support its loads and allow thermal growth while controlling alignment.",
 "topics": [
  [
   "Shafts, axles and overhang",
   "A shaft transmits torque and often supports radial loads. An axle may primarily support a rotating wheel. Overhanging loads create bending moments and change bearing reactions.",
   "Resolve forces separately in perpendicular planes and combine moments at the critical section. For solid circular shafts σb = 32M/(πd³) and τt = 16T/(πd³). Use consistent torque units.",
   "Check alternating bending in a rotating shaft under a stationary transverse force. A shoulder radius, keyway, displacement at a gear mesh or angular misalignment at a bearing can govern before nominal yield."
  ],
  [
   "Bearing families and life",
   "Ball bearings suit low friction and high speed. Roller contact can carry heavier loads within a given envelope. Thrust, angular-contact and tapered arrangements have different directional capabilities. Bushings suit slow oscillation when wear and friction are acceptable.",
   "Basic rating life L10 = (C/P)ᵖ million revolutions, with dynamic rating C and equivalent load P in the same units. Use p = 3 for balls and 10/3 for rollers. This is a statistical rating under specified conditions.",
   "Check static capacity, speed, lubricant, seals and misalignment in addition to life. A locating support constrains axial motion while a floating support allows thermal growth. Detail which ring can actually float."
  ],
  [
   "Keys, splines, interference and clamping hubs",
   "A key transmits torque through shear and bearing contact. Splines distribute load over multiple teeth. A clamped or interference hub uses friction over a cylindrical interface. Each needs suitable axial retention.",
   "Torque T corresponds to tangential force F = 2T/d at shaft diameter d. For an evenly loaded rectangular key, average shear ≈ F/(width × engaged length). Real spline load sharing can be unequal.",
   "Clamping hubs simplify disassembly but depend on interface friction. Press fits are compact but may split a thin hub or distort a bearing seat. Verify both tolerance extremes and assembly force."
  ],
  [
   "Couplings, lubrication and packaging",
   "A flexible coupling accommodates limited shaft misalignment but still imposes reaction forces and introduces torsional compliance. Lubrication controls friction, wear and heat while seals exclude contaminants.",
   "Measure angular error in radians and parallel offset in mm against the coupling rating. Estimate elastic twist φ = T/kt using torsional stiffness kt in N·m/rad. Include coupling windup in the position budget.",
   "Plan assembly from one end of the shaft. Check shoulder radius against bearing chamfer, tooling access to retainers, lubrication path and how a worn bearing can be removed."
  ]
 ],
 "problems": [
  [
   "A ball bearing runs at constant load P = 1 kN with C = 5 kN at 1,000 rpm. Estimate basic rating life in hours.",
   "Convert millions of revolutions to revolutions, then divide by rev/hour.",
   "L10 = 5³ = 125 million rev. Hours = 125,000,000/(1,000 × 60) ≈ 2,083 h. Duty spectrum, lubrication and shock still require evaluation."
  ],
  [
   "A 20 mm shaft transmits 12 N·m through a 6 mm wide key engaged over 18 mm. Estimate average key shear.",
   "Use the pitch radius of the shaft to find tangential force.",
   "F = 12/0.010 = 1,200 N. Shear area = 6 × 18 = 108 mm². τavg = 11.1 MPa. Check bearing pressure on the engaged key face and shaft fatigue at the keyway."
  ]
 ]
});
COURSE.push({
 "title": "Fastened joints, alignment and lost motion",
 "goal": "Treat joints as elastic members and distinguish positioning error caused by clearance from error caused by deformation.",
 "topics": [
  [
   "Preload and load sharing",
   "Tightening stretches the bolt and compresses the members. A separating service load adds some tension to the bolt and relieves compression in the members. The sharing changes after separation.",
   "C = kb/(kb + km), where kb and km are bolt and member stiffness. Before separation bolt tension = Fi + CP and remaining clamp = Fi − (1−C)P. Fi is initial preload, P external tension.",
   "Check proof load, thread stripping, bearing crushing and minimum remaining clamp. A torque setting is an indirect estimate of preload that changes with thread and under-head friction."
  ],
  [
   "Transverse load and locating features",
   "Clamped faces can carry shear through friction before sliding. After slip, bolts or locating pins may carry bearing and shear loads. A loose-clearance bolt hole is an uncertain precision locator.",
   "For one interface, slip capacity ≈ μ times total remaining clamp force. Use the actual number of slip planes and consider variation in minimum preload and friction.",
   "Separate the functions on a removable sensor plate: bolts clamp it and datums or dowels locate it. Check that the locating scheme accounts for temperature and avoids binding."
  ],
  [
   "Backlash, compliance and measurement",
   "Backlash is a dead zone on reversal while clearance is taken up. Compliance creates recoverable displacement under force once contact is established. Wear, joint slip and encoder quantization can add further error.",
   "For small rotation, tip error ≈ reach × angular error in radians. With elastic torque, angular deflection = T/kt. Record a torque–angle reversal loop to separate dead travel from loaded slope.",
   "A high-resolution encoder on a motor cannot observe motion lost in a loose output hub. Measure input and output together while reversing a known torque."
  ]
 ],
 "problems": [
  [
   "A bolt has 4 kN preload and C = 0.25. A 2 kN separating load is applied. Find bolt tension, remaining clamp and theoretical separation load.",
   "Use the closed-joint equations and set remaining clamp to zero for separation.",
   "Bolt tension = 4 + 0.25 × 2 = 4.5 kN. Clamp = 4 − 0.75 × 2 = 2.5 kN. Separation begins at P = 4/0.75 ≈ 5.33 kN if nothing else fails first."
  ],
  [
   "An output joint has 0.5° lost motion at reversal. What tip error can that produce at 0.30 m? Would a stiffer link fix it?",
   "Convert angle to radians before multiplying by reach.",
   "0.5π/180 = 0.00873 rad. Tip displacement ≈ 0.30 × 0.00873 = 0.00262 m, or 2.62 mm. A stiffer link reduces elastic bending but does not take up this joint clearance."
  ]
 ]
});
COURSE.push({
 "title": "Dimensions, fits and tolerance stacks",
 "goal": "Work backward from the required assembled function to the allowed range of each dimension.",
 "topics": [
  [
   "Functional dimensions and fits",
   "Nominal size describes intent. Limits define acceptable manufacturing variation. A clearance fit always has a gap, an interference fit always overlaps before assembly, and a transition fit can produce either.",
   "Cmin = boremin − shaftmax and Cmax = boremax − shaftmin. Positive values are clearance and negative values indicate interference. Distinguish diametral clearance from radial clearance, which is half as large in a centered fit.",
   "For an engine piston or rotating sleeve, include temperature, lubrication and shape error. For an interference fit also check assembly method, hub stress and final internal diameter."
  ],
  [
   "Worst-case stacks",
   "Start with a closed dimensional loop along the functional direction. Add or subtract each dimension according to whether increasing it opens or closes the gap. Common datums can shorten a stack.",
   "For a linear chain g = A − B − C, minimum gap uses Amin, Bmax and Cmax. With symmetric tolerances ±t the worst-case half-width is the sum of absolute contributions.",
   "A coating on two opposing faces contributes twice its thickness to outside width. State whether dimensions apply before or after finish. Inspect the finished functional gap if possible."
  ],
  [
   "Statistical tolerance and capability",
   "Worst case guarantees interchangeability within specified limits. Statistical treatment estimates a distribution and needs evidence about centering, correlation and process stability.",
   "For independent inputs and g = Σaixi, variance σg² = Σai²σi². Convert stated limits to standard deviations only with an explicit assumption. For correlated inputs include covariance terms.",
   "If the same cutter sets two dimensions, their errors may track. Subtraction of correlated dimensions can cancel common variation, while addition reinforces it. Sample actual parts before claiming an assembly yield."
  ]
 ],
 "problems": [
  [
   "A pocket is 25.00 ± 0.05 mm wide. Two spacers inside are each 12.40 ± 0.04 mm. Determine minimum and maximum free gap.",
   "Treat the two spacers as separate contributors in series.",
   "gmin = 24.95 − 2 × 12.44 = 0.07 mm. gmax = 25.05 − 2 × 12.36 = 0.33 mm. Nominal gap = 0.20 mm."
  ],
  [
   "Two independent centered dimensions each vary with σ = 0.02 mm. Find the standard deviation of their difference. What if they share identical drift?",
   "Use variances for independent terms and reason about a common offset.",
   "σdifference = √(0.02² + 0.02²) ≈ 0.0283 mm. Identical common drift cancels in a difference, so its contribution must not be counted as independent twice."
  ]
 ]
});
COURSE.push({
 "title": "Manufacturing processes and production decisions",
 "goal": "Match the geometry, material and quantity to a process that can make the required functional features.",
 "topics": [
  [
   "Machining and holemaking",
   "Turning naturally generates coaxial surfaces. Milling uses a rotating cutter to make flats and pockets. Drilling makes a hole, boring can correct its axis, reaming refines size and finish, and tapping forms an internal thread.",
   "A cylindrical end mill leaves an internal corner radius at least its effective cutting radius. Deep narrow pockets need high tool reach, reducing stiffness. Leave space for drill tip and tap runout in blind holes.",
   "Turn adjacent bearing seats in one setup to preserve coaxiality. Use real workholding faces and plan the order of operations. Manual machining suits simple one-offs while CNC enables repeatable toolpaths."
  ],
  [
   "Sheet metal, weldments and castings",
   "Sheet metal forms economical stiff folded sections. Weldments join simple stock into large structures. Castings form near-net shapes but need draft, shrink allowance and accessible finishing stock.",
   "A bent sheet’s flat length includes bend allowance along a neutral layer. It depends on bend angle, inside radius, thickness and process-dependent neutral-axis location. Weld shrinkage can move datums after machining.",
   "Keep holes away from bend deformation zones. Finish-machine critical bearing seats after welding when feasible. Compare a casting’s tooling lead time with machining a low-volume prototype from stock."
  ],
  [
   "Additive manufacturing and molding",
   "Layered printing supports fast iteration and internal geometry. Orientation changes supports, finish and strength. Injection molding trades tooling cost for fast repeated cycles and requires a fillable, ejectable geometry.",
   "For molded parts use draft, reasonably uniform walls and ribs. A thick boss intersection can sink or warp. A printed prototype can establish access or ergonomics but does not establish production shrinkage.",
   "For a glove component, compare orientation and post-processing with a fit coupon. For production evaluate parting line, gates, undercuts and insert installation. Verify the final material and process in functional tests."
  ],
  [
   "Volume, lead time and assembly cost",
   "Unit cost includes material, machine time, handling, inspection and scrap. Fixed costs include tooling and programming. An engineering change can move the economic crossover significantly.",
   "Total cost C = F + Nv for fixed cost F, accepted quantity N and variable cost v. Set costs equal to find break-even. Include expected revisions and reject rates when evidence is available.",
   "A more expensive captive fastener may reduce assembly time and dropped hardware. Count the operations, tool changes and inspections required for the complete assembly."
  ]
 ],
 "problems": [
  [
   "A machined cover costs $24 each. A molded version costs $9,000 tooling and $6 each. Which costs less at 300 and 800 units?",
   "Find the crossover and check total costs at both actual quantities.",
   "Break-even = 9,000/(24−6) = 500 units. At 300, machining costs $7,200 and molding $10,800. At 800, machining costs $19,200 and molding $13,800."
  ],
  [
   "A design contains a deep rectangular pocket with sharp internal corners. Propose two buildable changes and explain their effect.",
   "Consider the mating component and the cutter’s diameter and reach.",
   "Round the mating component corners to clear an achievable tool radius, or add local corner relief if mating edges must remain square. A larger cutter and shorter reach can improve stiffness, finish and cycle time."
  ]
 ]
});
COURSE.push({
 "title": "Drawings, datums, assembly and inspection",
 "goal": "Define the geometry an inspector can reproduce and the assembly sequence a technician can actually perform.",
 "topics": [
  [
   "Datums and constraint",
   "A datum is an ideal reference derived from a datum feature. Select reference features that reproduce functional mounting. A rigid body has three translations and three rotations to constrain.",
   "In a seated 3–2–1 planar arrangement, three noncollinear primary contacts remove normal translation and two tilts. Two secondary contacts remove one translation and rotation. A tertiary stop removes the last translation.",
   "A drawing dimension from a cosmetic face can pass while the functional hole pattern shifts. Reference the mounting face and actual locators when specifying and inspecting the pattern."
  ],
  [
   "Geometric controls",
   "Size limits alone do not locate or orient a feature. Flatness controls one surface’s form. Perpendicularity controls orientation relative to a datum. Position locates a feature within its specified zone. Runout is evaluated during rotation about a datum axis.",
   "Basic dimensions define ideal geometry. The feature control frame defines the tolerance zone and datum order where required. A diameter symbol on a position tolerance specifies a cylindrical zone for the axis.",
   "A shaft can bind in two individually acceptable bores if the axes disagree. Inspect both relative to their functional frame. Avoid assigning flatness a datum reference."
  ],
  [
   "Inspection and assembly sequence",
   "Choose the instrument for the quantity. A micrometer measures local size, a bore gauge compares internal diameters, an indicator tracks variation during a sweep, and a functional gauge can test mating assembly conditions.",
   "Plan a sequence: establish datums, seat the part, measure critical features, document temperature and repeatability. Inspect final condition when coatings, heat treatment or assembly can distort geometry.",
   "Review part insertion path, access for tools, torque sequence, cable routing and service removal. A CAD interference check in the final pose does not prove that the assembly can be built."
  ]
 ],
 "problems": [
  [
   "An axis is measured 0.06 mm in x and 0.08 mm in y from its basic location, parallel to nominal. Does it fit a Ø0.18 mm position zone with no bonus?",
   "Find the radial offset and compare to the zone radius.",
   "Offset = √(0.06² + 0.08²) = 0.10 mm. Zone radius = 0.09 mm, so it falls outside. Equivalently the required diametral zone is 0.20 mm."
  ],
  [
   "How would you diagnose a shaft that turns freely before tightening a housing cover but binds afterward?",
   "Separate size error from assembly-induced displacement.",
   "Measure alignment and turning torque before and after controlled tightening. Check seating debris, cover flatness, bearing preload and datum stack. Apply a known shim or change tightening sequence to discriminate among plausible causes."
  ]
 ]
});
COURSE.push({
 "title": "Model choice, loads and boundary conditions",
 "goal": "Start analysis with the engineering decision and a hand estimate. Add model detail where it changes that decision.",
 "topics": [
  [
   "Choosing model fidelity",
   "A free-body diagram gives reactions, a beam gives global stress and motion, and finite elements resolve more complex geometry and load paths. Write the quantity of interest before choosing a tool.",
   "Define a target and scale: for a 0.5 mm travel budget a prediction error of 0.3 mm can change the design decision. Compare an upper and lower stiffness estimate before investing in a detailed joint model.",
   "For a link with uncertain end restraint, bound its response using plausible supports. If both bounds violate the requirement, improve the design before fine-tuning the mesh."
  ],
  [
   "Load cases and constraints",
   "Loads arise from gravity, acceleration, contact, preload, temperature, jams and assembly. The extreme load direction or worst combination may occur away from the nominal pose.",
   "Enforce only the motions the support physically prevents. Balance ΣF and ΣM with model reactions. Apply a distributed load over its real footprint when local stress matters.",
   "Fixing an entire bolt-hole surface can over-stiffen a mount. Model the mating surface and clamping, or bracket the restraint with a sensitivity study. Check the deformed shape before reading the stress scale."
  ],
  [
   "Linear, nonlinear and contact analysis",
   "Linear statics assumes constant stiffness and unchanged load paths. Contact opening, frictional slip, material yielding and large displacement can change stiffness during loading.",
   "In a linear elastic problem Ku = F, doubling load doubles displacement. If supports open or the structure changes orientation appreciably, update equilibrium in increments. Modal analysis around a loaded state may need its tangent stiffness.",
   "A preloaded flange can behave stiffly until one edge lifts. Compare contact pressure and separation with a hand estimate. Refine load increments and check residual equilibrium for nonlinear solutions."
  ]
 ],
 "problems": [
  [
   "A bracket model reacts 100 N vertically against an applied 100 N. The load acts 0.20 m from the fixed face. What additional reaction check is required?",
   "Take moments about the support using both force resultants and any applied couples.",
   "The support must balance 100 × 0.20 = 20 N·m. Correct vertical force alone cannot establish the correct couple or load distribution. Check the direction and location of resultants."
  ],
  [
   "At 100 N the model predicts 0.20 mm displacement. At 200 N a bench test shows 0.65 mm. Suggest a physical cause and a discriminating test.",
   "Linear extrapolation predicts 0.40 mm, so inspect what changed between loads.",
   "Record displacement and interface opening during a load/unload sweep. A new slope or hysteresis may indicate joint slip or gap opening. Measure fixture motion separately and check for residual set after unloading."
  ]
 ]
});
COURSE.push({
 "title": "Mesh quality, verification and model interpretation",
 "goal": "Check that numerical predictions stabilize for the actual engineering quantity and respond correctly to limiting cases.",
 "topics": [
  [
   "Discretization and convergence",
   "A mesh approximates continuous displacement fields. Stress is inferred from displacement gradients and can converge more slowly than global travel. Poorly shaped elements or insufficient through-thickness resolution can distort bending.",
   "Track the same response at the same physical point or region as element size decreases. Report relative change between refinements with the mesh size. A tiny change between two similar meshes is evidence, not a universal error bound.",
   "Refine fillets and contact regions locally while comparing reactions and global displacement. Verify that units, section thickness, material orientation and connection definitions match the hand model."
  ],
  [
   "Singularities and local peaks",
   "A zero-radius corner or point force can give an unbounded theoretical peak in an elastic continuum. A finer mesh then reports a higher maximum even while displacement and reaction converge.",
   "Distinguish a real finite-radius stress concentration, which can converge when resolved, from an idealized singularity. Choose a stress measure tied to a physical failure criterion, gauge length or actual geometry.",
   "If notch-root fatigue governs, measure and model the radius and actual surface condition. If global deflection governs, report converged deflection and explain the local peak separately."
  ],
  [
   "Static, modal and contact outputs",
   "Static displacements correspond to the specified loads. A modal solution provides frequencies and shapes with arbitrary normalization. Contact analyses may depend strongly on preload, friction and initial gap.",
   "For undamped modes Kφ = ω²Mφ. Mode shape φ is a relative shape. Forced amplitude requires excitation, damping and effective participation. Contact pressure integrates to a force on the interface.",
   "Compare calculated mode shapes to measured motion at corresponding locations. A matching frequency with a different shape may represent a different mode. For contact, check pressure resultants and contact status."
  ]
 ],
 "problems": [
  [
   "Successive meshes predict 2.00, 2.12 and 2.14 mm displacement. Quantify the last change. Is this enough to validate the result?",
   "Keep numerical convergence and agreement with hardware separate.",
   "Change = 0.02/2.14 × 100 ≈ 0.93%. Check whether that is adequate for the design tolerance. Convergence supports numerical verification. Hardware data under matching conditions are needed for validation."
  ],
  [
   "A modal plot shows 18 mm at a camera mount in its first mode. Can you compare it with a 1 mm operating limit?",
   "Ask how the eigenvector was normalized and what excites the structure.",
   "No physical operating displacement follows from eigenvector scale alone. Use measured or estimated forcing, damping and a forced-response model, then compare with a displacement measurement at the camera."
  ]
 ]
});
COURSE.push({
 "title": "Test design, uncertainty and acceptance",
 "goal": "Design a measurement that distinguishes competing explanations and produces an explicit engineering decision.",
 "topics": [
  [
   "Measurand, fixture and instrumentation",
   "Specify quantity, reference frame, location, direction, bandwidth and operating condition. Fixtures can change stiffness, introduce friction or create unintended moments. A precise reading of the wrong motion can be misleading.",
   "For series deflection under one load, δtotal = δpart + δfixture. If both are linear, 1/keq = 1/kpart + 1/kfixture. Dynamic tests also require adequate sensor bandwidth and sample rate with anti-alias filtering.",
   "Align a load cell with the applied force. Measure travel relative to the part’s mounting face, or calibrate fixture compliance with a stiff reference. Recheck zero after remounting."
  ],
  [
   "Bias, repeatability and uncertainty",
   "Repeated trials quantify scatter. A biased calibration, thermal drift or misalignment can shift every result together. Calibration against several known loads helps distinguish offset and scale errors.",
   "For independent uncertainties in a sum or difference, standard uncertainty u = √(u₁² + u₂²). For correlated readings include covariance. Averaging independent repetitions reduces random uncertainty of the mean, while systematic bias persists.",
   "Report a value with units, conditions and uncertainty. A test that barely meets a limit should follow a pre-agreed acceptance rule including guard bands where appropriate."
  ],
  [
   "Validation and experiments",
   "Validation tests whether the model is adequate for its intended conditions. Control known variables, vary the uncertain mechanism deliberately and include multiple levels when a threshold or nonlinearity is plausible.",
   "Compare like coordinates, references and load histories. Plot prediction and measurement over a range. A residual proportional to force suggests a stiffness discrepancy; a nearly constant offset suggests referencing or zero error.",
   "A fixture calibrated at one load may be nonlinear elsewhere. Test both loading directions, repeat after reassembly and record any drift. Name the outcome that would cause you to change the design."
  ]
 ],
 "problems": [
  [
   "A load of 50 N causes 1.40 mm bench motion including 0.40 mm fixture travel. Find specimen stiffness and the stiffness you would infer without correction.",
   "Subtract displacements measured in the same direction and at the same load.",
   "Corrected travel = 1.00 mm, so kpart = 50 N/mm. Uncorrected k = 50/1.40 = 35.7 N/mm. The fixture makes the specimen appear softer."
  ],
  [
   "A part measures 0.96 mm against a 1.00 mm upper limit. Independent standard uncertainties are 0.015 and 0.020 mm. Does it pass a mean + 2u rule?",
   "Calculate combined uncertainty before applying the stipulated decision rule.",
   "u = √(0.015² + 0.020²) = 0.025 mm. Guarded upper value = 0.96 + 0.050 = 1.010 mm. Evidence is insufficient for acceptance under that rule; improve the measurement or increase design margin."
  ]
 ]
});
COURSE.push({
 "title": "Robot motion, degrees of freedom and joint loads",
 "goal": "Start with the task at the tool, map it to joint motion, then identify the load each actuator and bearing must carry.",
 "topics": [
  [
   "Degrees of freedom and actuation",
   "A degree of freedom is an independent configuration coordinate. Constraints reduce possible motion. A mechanism can have more mechanical freedoms than independently commanded inputs.",
   "List coordinates, actuators and active constraints for each operating state. An underactuated arm may use passive compliance, sequencing or locks to determine which joint moves under a given command.",
   "For a modular arm sketch the locked and unlocked configurations separately. Trace how a distal load reaches the frame in each state. A pose command alone cannot demonstrate lock engagement."
  ],
  [
   "Forward and inverse kinematics",
   "Forward kinematics maps joint configuration to tool pose. Inverse kinematics asks which configurations reach a target. Some targets have multiple solutions, some none, and practical solutions must respect joint, cable and collision limits.",
   "For planar links L₁,L₂ and relative angles q₁,q₂, x = L₁cos q₁ + L₂cos(q₁+q₂), y = L₁sin q₁ + L₂sin(q₁+q₂). For unrestricted rotation radial reach lies between the difference and sum of link lengths.",
   "Choose among elbow poses using clearance, load and continuity across a trajectory. A pose reachable geometrically may require an impractical joint speed near a singularity."
  ],
  [
   "Jacobians, gravity and joint loads",
   "The Jacobian relates small joint motion to tool motion at the current pose. Its transpose maps a wrench applied by the tool to joint efforts through virtual work. A straight planar arm loses an instantaneous motion direction.",
   "v = Jq̇ and τ = JᵀF with consistent frames. Add gravity moments Σmgℓ⊥, acceleration and friction separately. For a single fixed-axis link Tacc = Iα. A multi-joint dynamic model also includes coupled inertial terms.",
   "Measure lever arms perpendicular to gravity. Put each link’s mass at its center of mass for static gravity and use its full inertia for acceleration. Check bearing moments even where no motor torque acts about an axis."
  ]
 ],
 "problems": [
  [
   "Two planar links are 0.20 and 0.10 m long. At q₁ = 90° and q₂ = −90°, where is the tip relative to the pivot?",
   "The second link’s absolute angle is the sum of the two angles.",
   "First link contributes (0, 0.20) m. Second lies at 0°, contributing (0.10, 0) m. Tip is (0.10, 0.20) m. These are relative joint angles, not two absolute angles."
  ],
  [
   "A 1.5 kg payload lies 0.4 m from a shoulder at 60° above horizontal. Estimate its gravity torque. What if the arm is vertical?",
   "Use the horizontal projection of the pivot-to-payload vector.",
   "Lever arm = 0.4 cos60° = 0.20 m. Torque magnitude = 1.5 × 9.81 × 0.20 = 2.94 N·m. At exactly vertical, gravity torque from the centered payload goes to zero while bearing load remains."
  ]
 ]
});
COURSE.push({
 "title": "Actuators, gearing and feedback",
 "goal": "Convert the joint duty cycle into motor-side operating points and measure position where the requirement applies.",
 "topics": [
  [
   "Motor torque, speed and current",
   "An electric motor needs current for torque and voltage headroom as it spins. At stall its mechanical output power is zero, even though winding heating may be high. Real drives also impose current and voltage limits.",
   "For a simplified steady permanent-magnet DC motor T ≈ KtI and V ≈ IR + Keω. Mechanical power is Tω. A linear idealized torque–speed line at fixed voltage runs from stall torque to no-load speed.",
   "Plot each motion segment at its simultaneous speed and torque. A catalog peak torque and no-load speed describe different ends of the curve. Check warm windings and minimum bus voltage."
  ],
  [
   "Gearbox and actuator selection",
   "Reduction increases available output torque at the cost of speed. Increasing ratio also increases motor speed and acceleration for the same joint motion. A linear actuator may simplify translation if stroke and package permit.",
   "For forward drive ωmotor = Gωjoint and Tmotor,load ≈ Tjoint/(ηG). Ideal load inertia referred to motor is Iload/G². Add motor inertia times motor acceleration; account for gearbox inertia and efficiency consistently.",
   "Compare direct drive, reduction and counterbalance for a shoulder. Check gearbox torque rating, lost motion, output bearing load, backdriving and power-off holding independently."
  ],
  [
   "Duty cycle and thermal limits",
   "Peak torque may be allowed briefly. Continuous torque depends on the heat path and ambient. A motor that repeatedly pauses under gravity may heat most during the hold, even though the shaft does no mechanical work.",
   "Trms = √[Σ(Ti²ti)/Σti] approximates copper-heating demand if torque tracks current and cooling is comparable. Check peak-current duration and thermal time constants separately. At high speed other losses may matter.",
   "Measure current and temperature through a representative repeated cycle until temperatures stabilize. A housing temperature can lag and underestimate winding temperature."
  ],
  [
   "Position, velocity and torque control",
   "Encoders measure position or displacement increments. Velocity can be estimated from increments over time. A current loop can regulate motor torque; outer velocity and position loops command the inner loops. An incremental sensor needs a reference after startup.",
   "For N counts/rev at the measured axis, ideal angular increment = 2π/N. Gear reduction improves ideal motor-side resolution referred to output, but backlash, flexure and calibration still affect accuracy.",
   "Output sensing can observe lost motion hidden from the motor encoder. When tracking lags, log command, input angle, output angle and current to distinguish saturation from mechanical windup."
  ]
 ],
 "problems": [
  [
   "A joint needs 6 N·m at 3 rad/s. A 15:1 reducer is 80% efficient in forward drive. Find the motor operating point and input mechanical power.",
   "Refer torque and speed to the same side before multiplying.",
   "Motor torque = 6/(15 × 0.8) = 0.50 N·m. Speed = 15 × 3 = 45 rad/s. Input = 22.5 W, compared with 18 W at the joint. Check the motor curve at 45 rad/s."
  ],
  [
   "A motor supplies 0.4 N·m for 1 s and zero for 3 s. Compare average and RMS torque. Which is more relevant to copper heating?",
   "Square the torque before averaging its thermal contribution.",
   "Mean torque = 0.4/4 = 0.10 N·m. RMS = √(0.4²/4) = 0.20 N·m. Under the stated torque–current model, RMS corresponds to mean winding I²R heating."
  ]
 ]
});
COURSE.push({
 "title": "Mobile robots, sensing and hardware integration",
 "goal": "Check contact forces and stability, then integrate sensors, wiring, thermal paths and service access through the entire motion envelope.",
 "topics": [
  [
   "Drivetrain selection and traction",
   "Differential drive steers by varying wheel speeds. Mecanum permits lateral translation using angled rollers but depends on roller orientation, wheel contact and load distribution. Wheel odometry can drift when tires slip.",
   "On a slope, Fdemand ≈ ma + mg sinθ + Crr mg cosθ. Ideal friction ceiling is μNdrive. Wheel torque = force × radius, with distribution among driven contacts appropriate to the maneuver.",
   "Compare required force with traction before selecting a bigger motor. Measure motion independently of wheel encoders on the intended floor. If lateral docking is essential, test it under uneven wheel loading."
  ],
  [
   "Center of mass and stability",
   "The projected resultant load must stay within the support polygon for quasi-static stability. During acceleration the effective load includes inertia. A robot can tip before the tires slip, or slip before tipping.",
   "For level ground and a rigid chassis, acrit = gb/h, with b the horizontal distance from COM projection to the tipping edge and h the COM height. Compare this ideal estimate with the traction limit.",
   "Place a heavy battery low and check every payload position. Sudden stops, compliant tires, floor transitions and changes in support contacts warrant a dynamic test beyond the static estimate."
  ],
  [
   "Sensors, harnesses and packaging",
   "Sensor accuracy depends on its mechanical reference, mounting rigidity, calibration and timing. Cable resistance, connector motion and electrical interference can appear as mechanical faults.",
   "At speed v, an uncompensated sensor delay Δt corresponds to position lag vΔt. Check flex-rated cable bend radius and harness clearance over the complete swept volume. Use strain relief at fixed transitions.",
   "For a vision-guided base, compare timestamped camera observations with independent chassis motion. Separate motion blur, timing offset and mast vibration before redesigning the mount."
  ],
  [
   "Reliability, thermal paths and maintainability",
   "Identify what fails on loss of power, stalled motion, disconnected sensing or lost reference. Make high-wear parts accessible. Route motor heat into an intentional path and consider nearby temperature-sensitive electronics.",
   "Estimate steady temperature rise as dissipation × thermal resistance. Review stop energy and gravitational holding separately. Test limits with representative mass and operating temperature.",
   "Use a dummy payload to check holding and controlled stopping. Inspect pinch zones, cable strain and access for replacing an encoder without losing mechanical registration. Record the acceptance condition before the test."
  ]
 ],
 "problems": [
  [
   "A chassis has COM height 0.40 m and 0.20 m horizontal distance to the nearest side edge. Estimate lateral tipping acceleration. Compare with μ = 0.35 and all wheels sharing traction on level ground.",
   "Compare the two force limits as accelerations.",
   "Tip threshold = 9.81 × 0.20/0.40 = 4.91 m/s². Ideal friction limit = 0.35 × 9.81 = 3.43 m/s². Slip occurs first under those simplifying assumptions."
  ],
  [
   "A camera reports a 24 mm longitudinal offset while a robot moves at 0.8 m/s. What timing error could explain it? How would you distinguish it from a fixed mounting offset?",
   "Convert distance to metres and test both directions at several speeds.",
   "Delay = 0.024/0.8 = 0.030 s, or 30 ms. Timing-induced position error grows with speed and reverses with travel direction. A fixed geometric offset in a consistent frame persists at rest."
  ]
 ]
});
COURSE.push({
 "title": "Energy balances and heat transfer",
 "goal": "Define the thermal boundary, then trace heat from the source to its surroundings.",
 "topics": [
  [
   "First and second laws",
   "Energy can be stored, transferred as heat or transferred as work. In a steady control volume storage is constant even though energy flows through it. Heat engines require a temperature difference and reject some heat.",
   "For a closed system ΔU = Qin − Wout if changes in bulk kinetic and potential energy are negligible. For a steady coolant stream with no phase change, Q̇ ≈ ṁcp(Tout − Tin). Use seconds consistently for rates.",
   "A Stirling engine’s measured speed establishes operation. To estimate shaft output measure torque at that speed. To estimate thermal efficiency also measure heat input over the same interval."
  ],
  [
   "Conduction, convection and radiation",
   "Heat conducts through solids, crosses a fluid boundary through convection and can transfer by radiation without contact. Several mechanisms may operate simultaneously from the same surface.",
   "Plane-wall Rcond = L/(kA). Convection Rconv = 1/(hA). Heat flow = ΔT/R. Net radiation to large surroundings ≈ εσA(Ts⁴−Tsur⁴) with temperatures in kelvin and appropriate view assumptions.",
   "A thick insulating pad can dominate the thermal path even with a large heatsink. Increasing area or reducing pad thickness helps only if contact and clamping remain adequate."
  ],
  [
   "Networks and transient response",
   "Resistances in series carry the same heat flow, so their temperature drops add. Parallel paths share temperatures at their end nodes. Thermal mass delays warm-up and cool-down.",
   "For a single lumped body, heat capacity Cth = mcp in J/K, and τ = Rth Cth in seconds. The single-temperature approximation requires small internal temperature gradients.",
   "A brief test can miss a steady overheating problem. Measure temperatures along the path to locate the dominant resistance, and continue until the rise levels off under a repeatable load."
  ]
 ],
 "problems": [
  [
   "A 10 W source conducts through a 2 mm pad of conductivity 2 W/(m·K) and area 400 mm². Estimate the pad temperature drop.",
   "Convert thickness to metres and area to m².",
   "A = 0.0004 m². R = 0.002/(2 × 0.0004) = 2.5 K/W. ΔT = 10 × 2.5 = 25 K, before contact and convection drops."
  ],
  [
   "A laboratory engine receives 80 W of heat and delivers 0.12 N·m at 1,200 rpm. Estimate shaft power and thermal efficiency.",
   "Convert rpm to angular speed before multiplying by torque.",
   "ω = 1,200 × 2π/60 = 125.7 rad/s. Shaft power = 15.1 W. Thermal efficiency ≈ 15.1/80 = 18.9% under the stated steady input assumption."
  ]
 ]
});
COURSE.push({
 "title": "Fluid flow, pressure losses and pumps",
 "goal": "Connect mass conservation to pressure loss, then find a pump operating point that supplies the actual branches.",
 "topics": [
  [
   "Continuity and flow regime",
   "An incompressible stream speeds up through a smaller cross section at fixed flow. Viscosity resists velocity gradients. The relative importance of inertia and viscosity influences the pressure-loss law.",
   "Q = Av, ṁ = ρQ and Re = ρvD/μ for round pipe. Q in m³/s, v in m/s, density ρ in kg/m³ and dynamic viscosity μ in Pa·s. Account for elevation and velocity changes when comparing static pressures.",
   "A pressure drop across a contraction can include acceleration as well as irreversible loss. Choose pressure-tap locations and compare like velocities before attributing all of it to friction."
  ],
  [
   "Distributed and local losses",
   "Wall friction dissipates energy along pipe. Fittings, bends and valves add local losses. Losses in series add, while parallel branches between the same nodes share pressure difference.",
   "Darcy–Weisbach Δp = (fL/D + ΣK)ρv²/2 for a constant-diameter run. Use the Darcy friction factor. Fully developed laminar circular flow has f = 64/Re. For changing diameters sum terms with each reference speed.",
   "In laminar flow loss scales linearly with flow. With nearly constant turbulent friction factor it scales roughly with flow squared. A narrow branch can receive little coolant even at adequate total flow."
  ],
  [
   "Pump and fan selection",
   "A pump supplies pressure rise at a flow rate. Operating flow is found where its curve intersects the system requirement. Free-flow and shutoff ratings are endpoints. Filters and enclosures shift a fan’s operating point.",
   "Hydraulic power = ΔpQ. Shaft power = ΔpQ/ηpump. With similar conditions and one impeller, speed changes approximately scale corresponding flow, head and power as N, N² and N³.",
   "For the coolant manifold compare designs at the same stated boundary, such as fixed pump speed or fixed flow. Measure branch temperatures and flow separately to distinguish low flow from a larger branch heat load."
  ]
 ],
 "problems": [
  [
   "Water flows at 1 L/min through a 10 mm inside-diameter tube. Estimate mean speed and Reynolds number for ρ = 1,000 kg/m³ and μ = 0.001 Pa·s.",
   "Convert litres per minute to m³/s. Compute circular area.",
   "Q = 1.667 × 10⁻⁵ m³/s. A = π × 0.010²/4 = 7.85 × 10⁻⁵ m². v ≈ 0.212 m/s and Re ≈ 2,120. This is near transition, so avoid assuming robust turbulent behavior."
  ],
  [
   "A pump supplies 2 L/min against 45 kPa at 50% efficiency. Estimate shaft power. What changes if two similar branches are in parallel?",
   "Compute hydraulic power first. Separate system flow from branch flow.",
   "Q = 3.33 × 10⁻⁵ m³/s. Hydraulic power = 45,000Q = 1.50 W. Shaft input = 3.0 W. At this total operating point identical parallel branches split flow equally and see the same node pressure drop."
  ]
 ]
});
COURSE.push({
 "title": "Electrical power, controls and estimation",
 "goal": "Use the electrical and controls fundamentals that most often change a mechanical design decision.",
 "topics": [
  [
   "Circuit and motor fundamentals",
   "Voltage drives current through impedance. A resistance dissipates energy as heat. During rapid changes, motor inductance limits current slew, and a spinning motor generates opposing back EMF.",
   "Ohm’s law V = IR. For steady DC, Pin = VI and resistive loss = I²R. Approximate winding equation V = IR + L dI/dt + Keω. Include wiring and connectors in the voltage-drop budget.",
   "A motor startup can reset a logic board through shared supply impedance. Measure the bus and logic rails during the event and compare minimum voltage with the controller’s operating range."
  ],
  [
   "Feedback and PID",
   "A feedback loop compares a measured output with a reference. Proportional action reacts to present error, integral accumulates error and derivative responds to the rate of change. Delay and compliance can erode stability.",
   "For an ideal PID, command u = Kp e + Ki∫e dt + Kd de/dt. Choose gains for the plant and sample rate. Saturation limits actuator authority, and the integrator may need anti-windup. Derivative action is sensitive to noise.",
   "When a joint overshoots, log target, sensor signal and delivered current. Backlash or a flexible transmission can produce oscillation that a simple increase in proportional gain worsens."
  ],
  [
   "Dimensional analysis and estimates",
   "Write the expected output unit first. Express inputs in compatible units and round only after checking scale. A dimensionless ratio can identify which effect matters most across designs.",
   "1 MPa = 1 N/mm², 1 L/min = 1.667 × 10⁻⁵ m³/s and 1 rpm = 2π/60 rad/s. Check that Pa × m³/s gives N·m/s, a watt. Ratios such as Re and damping ratio must have no units.",
   "Estimate a 1 kg payload at a one-metre horizontal reach as roughly 10 N·m. An answer of thousands of N·m suggests that a length in mm was used with a result labeled N·m."
  ]
 ],
 "problems": [
  [
   "A 24 V drive draws 8 A through a round-trip wiring resistance of 0.15 Ω. Find the drop, terminal voltage and heat in the wiring.",
   "Use the entire supply-and-return path exactly once.",
   "Drop = 8 × 0.15 = 1.2 V. Terminal voltage ≈ 22.8 V. Wiring heat = 8² × 0.15 = 9.6 W. Check how peak current and duty affect heating and controller headroom."
  ],
  [
   "An axis hits a hard stop while position demand continues to increase. It overshoots after release. Which two signals would you inspect before changing gains?",
   "Consider the difference between requested and delivered control action.",
   "Log actuator command versus applied current or saturation flag, plus the integrator state if available. Persistent position error during saturation can wind up the integral term. Check stop logic, anti-windup and mechanical backlash, then repeat the same motion."
  ]
 ]
});
