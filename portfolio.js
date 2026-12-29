"use strict";

const {projects,about} = window.PORTFOLIO_DATA;
const projectPreview = project => project.homePreview || project.preview;
const visibleProjects=projects.filter(project=>!project.hiddenFromNavigation);
const byId = id => projects.find(project => project.id === id) || projects[0];
const make = (tag, text, className) => {
  const node = document.createElement(tag);
  if(text !== undefined) node.textContent = text;
  if(className) node.className = className;
  return node;
};
const paragraphs = (node, values) => node.replaceChildren(...values.filter(Boolean).map(value=>make("p",value)));
const caseLink = id => byId(id).page ? "./"+byId(id).page : "./case-study.html?project=" + encodeURIComponent(id);
const homeLink = id => "./index.html" + (id === projects[0].id ? "" : "?project="+encodeURIComponent(id));
const query = new URLSearchParams(location.search);
let active = byId(document.body.dataset.project || query.get("project"));
const caseSections = active.sections.filter(section => section.slug!=="summary");
const defaultSection = sections => sections[0].slug==="opening" ? 0 : Math.max(0,sections.findIndex(section => section.slug==="problem"));
const requestedSection = caseSections.findIndex(section => section.slug===query.get("section")||section.title.toLowerCase().replaceAll(" ","-")===query.get("section")||section.aliases?.includes(query.get("section")));
let currentSection = requestedSection<0?defaultSection(caseSections):requestedSection;
let currentMedia = 0;
const stage = document.querySelector("#preview");
const visual = document.querySelector("#projectVisual");
const caption = document.querySelector("#projectCaption");
const imageDialog=document.querySelector("#imageDialog");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const duration = 240;
let mediaRevision = 0;
function reveal(node) {
  if(!node.hidden&&!motion.matches&&node.animate){
    node.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration,easing:"ease-out"});
  }
}
if(imageDialog){
  imageDialog.querySelector("button").addEventListener("click",()=>imageDialog.close());
  imageDialog.addEventListener("click",e=>{if(e.target===imageDialog)imageDialog.close()});
}
function enlarge(image,e){
  if(!imageDialog||typeof imageDialog.showModal!=="function")return;
  e.preventDefault();
  const expanded=document.querySelector("#enlargedImage");
  expanded.classList.toggle("phone-preview",image.classList.contains("phone"));
  expanded.src=image.src;expanded.alt=image.alt;
  imageDialog.showModal();
}
function getMedia(media,shape,canEnlarge=false) {
  // BEGIN CASE STUDY NATIVE AUTOPLAY V2
  if(media.kind==="video"&&document.body.dataset.page==="case"){
    const v=make("video",undefined,shape==="phone"?"phone video":"media-wide video");
    const label=media.alt||"Project demonstration";
    // Set the native attributes and properties before assigning the source.
    // This is important for Safari and iOS autoplay policies.
    v.dataset.caseAutoplay="true";
    v.defaultMuted=true;v.muted=true;v.loop=true;v.playsInline=true;
    v.setAttribute("muted","");v.setAttribute("playsinline","");
    v.setAttribute("webkit-playsinline","");
    v.autoplay=true;v.preload="auto";v.controls=false;
    v.classList.add("loop-preview");
    v.tabIndex=0;v.setAttribute("role","button");
    let manuallyPaused=false,pending=false,seen=false;
    const updateLabel=()=>v.setAttribute("aria-label",(v.paused?"Play ":"Pause ")+label);
    const start=()=>{
      if(pending||!v.paused)return;
      v.muted=true;
      pending=true;
      try{Promise.resolve(v.play()).catch(()=>{}).finally(()=>{pending=false;});}
      catch(error){pending=false;}
    };
    const sync=()=>{
      if(!v.isConnected)return;
      seen=true;
      const r=v.getBoundingClientRect();
      // Wait for layout/metadata rather than cancelling native autoplay at 0x0.
      if(!r.width||!r.height)return;
      const visible=r.bottom>0&&r.top<window.innerHeight&&r.right>0&&r.left<window.innerWidth;
      const inactive=v.closest(".design-carousel-slide")?.inert;
      const enabled=visible&&!inactive&&!document.hidden&&!manuallyPaused;
      v.autoplay=enabled;
      if(enabled)start();
      else if(!v.paused)v.pause();
    };
    const toggle=()=>{
      if(v.paused){manuallyPaused=false;v.autoplay=true;start();}
      else{manuallyPaused=true;v.autoplay=false;v.pause();}
    };
    v.addEventListener("click",toggle);
    v.addEventListener("keydown",e=>{
      if(e.key===" "||e.key==="Enter"){e.preventDefault();toggle();}
    });
    v.addEventListener("play",updateLabel);
    v.addEventListener("pause",updateLabel);
    for(const event of ["loadedmetadata","loadeddata","canplay","case-video-visibility"]){
      v.addEventListener(event,sync);
    }
    if(typeof IntersectionObserver==="function"){
      const observer=new IntersectionObserver(()=>{
        if(seen&&!v.isConnected){observer.disconnect();return;}
        sync();
      },{threshold:[0,.01,.15,1]});
      observer.observe(v);
    }else{
      const check=()=>{
        if(seen&&!v.isConnected){window.removeEventListener("scroll",check);return;}
        sync();
      };
      window.addEventListener("scroll",check,{passive:true});
    }
    if(media.poster)v.poster=media.poster;
    v.src=media.src;
    updateLabel();
    requestAnimationFrame(sync);
    return v;
  }
  // END CASE STUDY NATIVE AUTOPLAY V2
  if(media.kind==="video"){
    const v=make("video",undefined,shape==="phone"?"phone video":"media-wide video");
    v.src=media.src;if(media.poster)v.poster=media.poster;
    v.controls=true;v.playsInline=true;v.preload="metadata";
    const label=media.alt||"Project demonstration";
    v.setAttribute("aria-label",label);
    if(media.autoplay){
      v.controls=false;
      v.defaultMuted=true;v.muted=true;v.loop=true;
      v.autoplay=!motion.matches;
      if(v.autoplay)v.preload="auto";
      // No visible controls; clicking, tapping or keyboard activation still pauses/plays.
      v.classList.add("loop-preview");
      v.tabIndex=0;v.setAttribute("role","button");
      const updateLabel=()=>v.setAttribute("aria-label",(v.paused?"Play ":"Pause ")+label);
      const togglePlayback=()=>v.paused?v.play().catch(()=>{}):v.pause();
      v.addEventListener("click",togglePlayback);
      v.addEventListener("keydown",e=>{
        if(e.key===" "||e.key==="Enter"){e.preventDefault();togglePlayback();}
      });
      v.addEventListener("play",updateLabel);
      v.addEventListener("pause",updateLabel);
      updateLabel();
    }
    return v;
  }
  const exact=media.src.endsWith("covered-ai.png");
  const img=make("img",undefined,shape==="phone"?"phone":"media-wide");
  img.src=media.src;img.alt=media.alt||media.title||"Project visual";
  img.decoding="async";
  if(exact){img.width=267;img.height=575;}
  else {
    img.classList.add("original-ratio");
    img.addEventListener("load",()=>{
      const isPhone=img.naturalHeight/img.naturalWidth>1.65 && img.naturalWidth<=650;
      img.classList.toggle("phone",isPhone);
      img.classList.toggle("media-wide",!isPhone);
    },{once:true});
  }
  if(!canEnlarge)return img;
  const link=make("a",undefined,"media-link");
  link.href=media.src;link.target="_blank";link.rel="noopener";link.setAttribute("aria-label","Enlarge "+(media.title||media.alt||"project visual"));
  link.append(img);link.addEventListener("click",e=>enlarge(img,e));
  return link;
}
// Keep the previous visual on screen until the incoming image is decoded.
// Only the newest selection is allowed to commit, including rapid clicks.
async function showMedia(media,shape,canEnlarge=false,onHomepageVideoEnded=null) {
  const revision=++mediaRevision;
  if(!media){visual.hidden=true;visual.replaceChildren();delete visual.dataset.src;return;}
  if(visual.dataset.src===media.src&&!visual.hidden&&visual.childElementCount)return;
  const next=getMedia(media,shape,canEnlarge);
  // HOME VIDEO AUTO-ADVANCE: only homepage project previews supply this callback.
  if(onHomepageVideoEnded&&next.tagName==="VIDEO"){
    next.loop=false;
    next.addEventListener("ended",()=>{
      // An outgoing preview must never advance the newly selected project.
      if(visual.querySelector(".visual-current")===next&&revision===mediaRevision){
        onHomepageVideoEnded();
      }
    });
  }
  next.classList.add("visual-layer");
  const image=next.tagName==="IMG"?next:next.querySelector("img");
  if(image&&image.decode&&!image.complete){
    await Promise.race([image.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,1600))]);
  }
  if(revision!==mediaRevision)return;
  const previous=visual.querySelector(".visual-current")||visual.lastElementChild;
  visual.hidden=false;visual.dataset.src=media.src;next.classList.add("visual-current");
  if(!previous||motion.matches||!next.animate){
    visual.replaceChildren(next);if(previous)reveal(next);return;
  }
  previous.classList.remove("visual-current");previous.classList.add("visual-layer");
  previous.inert=true;previous.setAttribute("aria-hidden","true");
  if(previous.tagName==="VIDEO")previous.pause();
  visual.replaceChildren(previous,next);
  previous.animate([{opacity:1},{opacity:0}],{duration,easing:"ease-out",fill:"forwards"});
  const incoming=next.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration,easing:"ease-out"});
  incoming.finished.catch(()=>{}).then(()=>{if(previous.parentElement===visual)previous.remove();});
}

// BEGIN FULL SIDEBAR KEYBOARD NAVIGATION
function focusSidebarControl(control){
  document.querySelectorAll(".arrow-nav-focus").forEach(node=>node.classList.remove("arrow-nav-focus"));
  control.classList.add("arrow-nav-focus");
  control.addEventListener("blur",()=>control.classList.remove("arrow-nav-focus"),{once:true});
  control.focus({preventScroll:true});
}
function installSidebarArrowNavigation(step,activate){
  const desktop=matchMedia("(min-width: 701px)");
  window.addEventListener("keydown",event=>{
    if(event.key==="Tab"){
      document.activeElement?.classList.remove("arrow-nav-focus");
      return;
    }
    if(!desktop.matches||event.defaultPrevented||event.altKey||event.ctrlKey||
       event.metaKey||event.shiftKey||event.isComposing||imageDialog?.open)return;
    const target=event.target;
    if(target?.closest?.("input,select,textarea,[contenteditable],video,dialog,.design-carousel,.mobile-project-carousel,.media-chooser"))return;
    if(target?.closest?.("button,a,[role=button]")&&!target.closest(".home-sidebar,.case-sidebar"))return;
    const direction=event.key==="ArrowDown"?1:event.key==="ArrowUp"?-1:0;
    if(direction){
      if(step(direction))event.preventDefault();
    }else if(event.key==="Enter"&&!event.repeat){
      if(activate(document.activeElement))event.preventDefault();
    }
  });
}
// END FULL SIDEBAR KEYBOARD NAVIGATION
if(document.body.dataset.page==="home"){
  const list=document.querySelector("#projects"),aboutButton=document.querySelector("#aboutButton"),aboutMedia=document.querySelector("#aboutMedia");
  let aboutActive=query.get("view")==="about";
  // BEGIN CLICKABLE HOME PREVIEW
  // Use a real anchor to preserve link behavior, including Cmd-click,
  // middle-click and the browser's Open Link in New Tab menu.
  const previewCaseLink=make("a",undefined,"home-preview-case-link");
  previewCaseLink.tabIndex=-1; // The existing case-study CTA remains keyboard accessible.
  const previewTooltip=make("span","View Case Study","home-preview-case-tooltip");
  previewTooltip.setAttribute("aria-hidden","true");
  previewCaseLink.append(previewTooltip);
  previewCaseLink.hidden=true;
  stage.append(previewCaseLink);
  function positionPreviewTooltip(event){
    const width=previewTooltip.offsetWidth;
    const height=previewTooltip.offsetHeight;
    const x=Math.max(8,Math.min(event.clientX+14,window.innerWidth-width-8));
    const y=event.clientY+height+24<window.innerHeight?event.clientY+16:
      Math.max(8,event.clientY-height-12);
    previewTooltip.style.left=x+"px";
    previewTooltip.style.top=y+"px";
  }
  previewCaseLink.addEventListener("pointerenter",positionPreviewTooltip);
  previewCaseLink.addEventListener("pointermove",positionPreviewTooltip);
  // END CLICKABLE HOME PREVIEW
  if(active.hiddenFromNavigation){
    active=visibleProjects[0];
    if(!aboutActive)history.replaceState({},"",homeLink(active.id));
  }
  const homeItems=visibleProjects.map(project=>{
    const li=make("li"),content=make("div"),button=make("button",project.label);
    button.type="button";
    const linkWrap=make("div",undefined,"case-link-wrap"),linkInner=make("div",undefined,"case-link-inner");
    const link=make("a","View case study","full-case");
    const ctaArrow=make("span","→","case-cta-arrow");
    ctaArrow.setAttribute("aria-hidden","true");
    link.append(ctaArrow);
    link.href=caseLink(project.id);
    linkInner.append(link);linkWrap.append(linkInner);
    button.addEventListener("click",()=>{
      if(!aboutActive&&active.id===project.id)return;
      active=project;aboutActive=false;history.replaceState({},"",homeLink(project.id));renderHome();
    });
    content.append(button,linkWrap);li.append(content);list.append(li);
    return {li,button,linkWrap,project};
  });
  // BEGIN MOBILE HOME PROJECT CAROUSEL
  const mobileProjectQuery=matchMedia("(max-width: 700px)");
  let mobileProjectCarousel=null;
  function createMobileProjectCarousel(){
    const carousel=make("div",undefined,"mobile-project-carousel");
    carousel.setAttribute("role","region");
    carousel.setAttribute("aria-label","Selected projects");
    carousel.setAttribute("aria-roledescription","carousel");
    const viewport=make("div",undefined,"mobile-project-viewport");
    viewport.tabIndex=0;
    viewport.setAttribute("aria-label","Swipe or use arrow keys to browse projects");
    const dots=make("div",undefined,"mobile-project-dots");
    dots.setAttribute("role","group");
    dots.setAttribute("aria-label","Select project");
    carousel.append(viewport,dots);
    stage.append(carousel);
    let selected=-1, visible=false, timer=0;
    const entries=visibleProjects.map((project,i)=>{
      const slide=make("section",undefined,"mobile-project-slide");
      slide.setAttribute("role","group");
      slide.setAttribute("aria-roledescription","slide");
      slide.setAttribute("aria-label",project.label+" ("+(i+1)+" of "+visibleProjects.length+")");
      const heading=make("h2",project.label,"mobile-project-title");
      const slot=make("div",undefined,"mobile-project-media");
      const progress=make("div",undefined,"mobile-project-progress");
      const fill=make("div");
      progress.append(fill);progress.hidden=true;
      progress.setAttribute("aria-hidden","true");
      const link=make("a","View case study","mobile-project-cta");
      link.href=caseLink(project.id);
      const arrow=make("span","→","case-cta-arrow");
      arrow.setAttribute("aria-hidden","true");
      link.append(arrow);
      slide.append(heading,slot,progress,link);
      viewport.append(slide);
      const dot=make("button",undefined,"mobile-project-dot");
      dot.type="button";
      dot.setAttribute("aria-label","Show "+project.label);
      dot.addEventListener("click",()=>homeItems[i].button.click());
      dots.append(dot);
      const media=projectPreview(project);
      const poster=media.kind==="video"?media.poster:media.src;
      if(poster){
        const img=make("img",undefined,project.shape==="phone"?"phone":"media-wide");
        img.src=poster;img.alt=media.alt||project.label;
        img.loading=i===0?"eager":"lazy";
        slot.append(img);
      }
      return {project,slide,slot,link,dot,media,poster,progress,fill,video:null};
    });
    const offset=i=>entries[i].slide.offsetLeft-entries[0].slide.offsetLeft;
    function stopVideo(entry){
      if(!entry.video)return;
      entry.video.autoplay=false;entry.video.pause();
      entry.video.removeAttribute("src");entry.video.load();
      entry.video=null;entry.progress.hidden=true;
      entry.fill.style.transform="scaleX(0)";
      if(entry.poster){
        const img=make("img",undefined,entry.project.shape==="phone"?"phone":"media-wide");
        img.src=entry.poster;img.alt=entry.media.alt||entry.project.label;
        entry.slot.replaceChildren(img);
      }else entry.slot.replaceChildren();
    }
    function startVideo(entry,index){
      if(entry.media.kind!=="video"||entry.video)return;
      const v=getMedia(entry.media,entry.project.shape);
      entry.video=v;
      v.defaultMuted=true;v.muted=true;v.playsInline=true;
      v.loop=false;v.controls=false;v.autoplay=!motion.matches;
      v.preload="auto";
      v.setAttribute("playsinline","");
      v.setAttribute("muted","");
      const tick=()=>{
        if(entry.video!==v)return;
        const fraction=Number.isFinite(v.duration)&&v.duration>0?v.currentTime/v.duration:0;
        entry.fill.style.transform="scaleX("+Math.max(0,Math.min(1,fraction))+")";
      };
      v.addEventListener("timeupdate",tick);
      v.addEventListener("loadedmetadata",tick);
      v.addEventListener("ended",()=>{
        if(!visible||selected!==index||entry.video!==v||aboutActive)return;
        advanceAfterHomeVideo(entry.project.id);
      });
      // Preserve keyboard/click playback for a non-autoplay media record.
      if(!entry.media.autoplay){
        v.tabIndex=0;v.setAttribute("role","button");
        v.setAttribute("aria-label","Play or pause "+entry.project.label);
        const toggle=()=>v.paused?v.play().catch(()=>{}):v.pause();
        v.addEventListener("click",toggle);
        v.addEventListener("keydown",event=>{
          if(event.key===" "||event.key==="Enter"){event.preventDefault();toggle();}
        });
      }
      entry.slot.replaceChildren(v);
      entry.progress.hidden=false;
      if(!motion.matches)v.play().catch(()=>{});
    }
    function select(index,scroll=true){
      if(index<0)return;
      const old=selected;
      selected=index;
      entries.forEach((entry,i)=>{
        const activeSlide=visible&&i===index;
        entry.slide.classList.toggle("is-active",activeSlide);
        entry.slide.inert=!activeSlide;
        entry.slide.setAttribute("aria-hidden",String(!activeSlide));
        entry.dot.setAttribute("aria-pressed",String(activeSlide));
        if(activeSlide){
          entry.dot.setAttribute("aria-current","true");
          startVideo(entry,i);
        }else{
          entry.dot.removeAttribute("aria-current");
          stopVideo(entry);
        }
      });
      if(scroll&&visible&&Math.abs(viewport.scrollLeft-offset(index))>2){
        viewport.scrollTo({left:offset(index),behavior:old<0||motion.matches?"instant":"smooth"});
      }
    }
    function syncFromScroll(){
      if(!visible||aboutActive)return;
      let nearest=0;
      entries.forEach((entry,i)=>{
        if(Math.abs(viewport.scrollLeft-offset(i))<Math.abs(viewport.scrollLeft-offset(nearest)))nearest=i;
      });
      if(nearest!==selected){
        // The original navigation remains the single source of project state and URL.
        homeItems[nearest].button.click();
      }
    }
    viewport.addEventListener("scroll",()=>{
      clearTimeout(timer);
      timer=setTimeout(syncFromScroll,140);
    },{passive:true});
    viewport.addEventListener("keydown",event=>{
      if(event.target!==viewport||event.altKey||event.ctrlKey||event.metaKey)return;
      const delta=event.key==="ArrowRight"?1:event.key==="ArrowLeft"?-1:0;
      if(!delta)return;
      event.preventDefault();
      const next=Math.max(0,Math.min(entries.length-1,selected+delta));
      if(next!==selected)homeItems[next].button.click();
    });
    window.addEventListener("resize",()=>{
      if(visible&&selected>=0)viewport.scrollLeft=offset(selected);
    },{passive:true});
    return {
      show(index){
        const wasVisible=visible;
        visible=true;carousel.hidden=false;
        if(!wasVisible)selected=-1;
        select(index);
      },
      hide(){
        visible=false;carousel.hidden=true;clearTimeout(timer);
        entries.forEach(stopVideo);
      }
    };
  }
  function syncMobileProjects(){
    const enabled=mobileProjectQuery.matches&&!aboutActive;
    document.body.classList.toggle("mobile-project-mode",enabled);
    stage.classList.toggle("mobile-project-mode",enabled);
    if(enabled){
      if(!mobileProjectCarousel)mobileProjectCarousel=createMobileProjectCarousel();
      mobileProjectCarousel.show(visibleProjects.indexOf(active));
    }else if(mobileProjectCarousel)mobileProjectCarousel.hide();
  }
  // END MOBILE HOME PROJECT CAROUSEL
  function renderProjectCaption(project) {
    caption.classList.add("problem-solution");
    caption.replaceChildren(...project.previewCopy.map(copy=>{
      const column=make("div",undefined,"preview-description");
      const match=copy.match(/^(Problem|Solution):\s*(.*)$/s);
      if(match)column.append(make("h2",match[1]+":","preview-label"),make("p",match[2]));
      else column.append(make("p",copy));
      return column;
    }));
  }
  function advanceAfterHomeVideo(projectId) {
    if(aboutActive||active.id!==projectId||visibleProjects.length<2)return;
    const index=visibleProjects.indexOf(active);
    if(index<0)return;
    // Continue from the first visible project when the final video finishes.
    homeItems[(index+1)%visibleProjects.length].button.click();
  }
  function renderHome() {
    homeItems.forEach(({li,button,linkWrap,project})=>{
      const selected=!aboutActive&&project.id===active.id;
      li.classList.toggle("active",selected);
      button.setAttribute("aria-pressed",String(selected));
      linkWrap.inert=!selected;linkWrap.setAttribute("aria-hidden",String(!selected));
    });
    aboutButton.setAttribute("aria-pressed",String(aboutActive));
    aboutMedia.hidden=!aboutActive;
    stage.classList.toggle("about-stage",aboutActive);
    stage.setAttribute("aria-label",aboutActive ? about.title : "Selected project preview");
    previewCaseLink.hidden=aboutActive;
    if(aboutActive)previewCaseLink.removeAttribute("href");
    else{
      previewCaseLink.href=caseLink(active.id);
      previewCaseLink.setAttribute("aria-label","View Case Study: "+active.label);
    }
    if(aboutActive){
      caption.classList.remove("problem-solution");
      showMedia(null);
      caption.replaceChildren(make("h2",about.title),...about.paragraphs.map(text=>make("p",text)));
      aboutMedia.replaceChildren(...about.media.map(media=>getMedia(media,"wide")));
      reveal(aboutMedia);
    }else{
      aboutMedia.replaceChildren();
      if(mobileProjectQuery.matches)showMedia(null);
      else{
        const previewProjectId=active.id;
        showMedia(projectPreview(active),active.shape,false,()=>advanceAfterHomeVideo(previewProjectId));
      }
      renderProjectCaption(active);
    }
    syncMobileProjects();
    reveal(caption);
  }
  // BEGIN HOME VIDEO PROGRESS
  // A non-interactive indicator along the top edge of the homepage preview.
  const videoProgress=make("div",undefined,"home-video-progress");
  const videoProgressFill=make("div",undefined,"home-video-progress-fill");
  Object.assign(videoProgress.style,{
    position:"absolute",top:"0",left:"0",right:"0",height:"1vh",
    background:"rgba(0,0,0,0.08)",overflow:"hidden",pointerEvents:"none",zIndex:"2"
  });
  Object.assign(videoProgressFill.style,{
    width:"100%",height:"100%",background:"#888888",
    transform:"scaleX(0)",transformOrigin:"left center"
  });
  videoProgress.setAttribute("role","progressbar");
  videoProgress.setAttribute("aria-label","Project video playback progress");
  videoProgress.setAttribute("aria-valuemin","0");
  videoProgress.setAttribute("aria-valuemax","100");
  videoProgress.setAttribute("aria-valuenow","0");
  videoProgress.hidden=true;
  videoProgress.append(videoProgressFill);
  if(getComputedStyle(stage).position==="static")stage.style.position="relative";
  stage.prepend(videoProgress);

  let progressVideo=null,progressFrame=0,progressListeners=null;
  function updateVideoProgress(){
    if(!progressVideo)return;
    const total=progressVideo.duration;
    const fraction=Number.isFinite(total)&&total>0
      ?Math.max(0,Math.min(1,progressVideo.currentTime/total)):0;
    videoProgressFill.style.transform="scaleX("+fraction+")";
    const percent=String(Math.round(fraction*100));
    if(videoProgress.getAttribute("aria-valuenow")!==percent){
      videoProgress.setAttribute("aria-valuenow",percent);
    }
  }
  function stopProgressFrame(){
    if(progressFrame){cancelAnimationFrame(progressFrame);progressFrame=0;}
  }
  function tickVideoProgress(){
    progressFrame=0;
    updateVideoProgress();
    if(progressVideo&&!progressVideo.paused&&!progressVideo.ended){
      progressFrame=requestAnimationFrame(tickVideoProgress);
    }
  }
  function refreshVideoProgress(){
    stopProgressFrame();
    tickVideoProgress();
  }
  function syncVideoProgress(){
    const next=visual.querySelector("video.visual-current");
    if(next===progressVideo)return;
    stopProgressFrame();
    if(progressListeners)progressListeners.abort();
    progressVideo=next;
    videoProgressFill.style.transform="scaleX(0)";
    videoProgress.setAttribute("aria-valuenow","0");
    videoProgress.hidden=!next;
    if(!next)return;
    progressListeners=new AbortController();
    for(const event of ["loadedmetadata","durationchange","timeupdate","play","pause","seeking","seeked","ended","emptied"]){
      next.addEventListener(event,refreshVideoProgress,{signal:progressListeners.signal});
    }
    refreshVideoProgress();
  }
  // Follow the visual that actually commits, including rapid manual selections.
  new MutationObserver(syncVideoProgress).observe(visual,{childList:true});
  syncVideoProgress();
  // END HOME VIDEO PROGRESS
  aboutButton.addEventListener("click",()=>{
    if(aboutActive)return;
    aboutActive=true;history.replaceState({},"","./index.html?view=about");renderHome();
  });
  renderHome();
  if(mobileProjectQuery.addEventListener)mobileProjectQuery.addEventListener("change",renderHome);
  else mobileProjectQuery.addListener(renderHome);
  // BEGIN HOME SCROLL NAVIGATION
  // Advance one navigation label at a time while preserving native scrolling.
  function installHomeScrollNavigation(canStep,step,{allowLoopPreview=false}={}){
    const isScrollControl=target=>target?.closest?.("select,input,textarea,[contenteditable],dialog")||
      (target?.closest?.("video")&&!(allowLoopPreview&&target.closest("video").classList.contains("loop-preview")));
    function hasScrollRoom(target,direction) {
      const root=document.scrollingElement;
      const room=el=>direction>0
        ?el.scrollHeight-el.clientHeight-el.scrollTop>3
        :el.scrollTop>3;
      for(let node=target instanceof Element?target:null;node&&node!==root&&node!==document.body;node=node.parentElement){
        if(/auto|scroll|overlay/.test(getComputedStyle(node).overflowY)&&room(node))return true;
      }
      return Boolean(root&&room(root));
    }
    let lastWheel=-Infinity,wheelDirection=0,wheelDistance=0,wheelConsumed=false;
    window.addEventListener("wheel",event=>{
      if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||isScrollControl(event.target)||
        Math.abs(event.deltaY)<=Math.abs(event.deltaX)||!event.deltaY)return;
      const now=performance.now(),direction=Math.sign(event.deltaY);
      // A single trackpad fling, including its inertial tail, must move at most one label.
      if(now-lastWheel>220||direction!==wheelDirection){
        wheelDistance=0;wheelConsumed=false;wheelDirection=direction;
      }
      lastWheel=now;
      if(wheelConsumed){if(event.cancelable)event.preventDefault();return;}
      if(hasScrollRoom(event.target,direction)||!canStep(direction)){wheelDistance=0;return;}
      if(!event.cancelable)return;
      event.preventDefault();
      const unit=event.deltaMode===1?16:event.deltaMode===2?window.innerHeight:1;
      wheelDistance+=Math.abs(event.deltaY)*unit;
      if(wheelDistance>=48&&step(direction)){
        wheelDistance=0;wheelConsumed=true;
      }
    },{passive:false});

    // Touch gestures only advance if the swipe began and ended at the relevant
    // scroll boundary; ordinary swipes through tall content retain native behavior.
    let touchStart=null;
    window.addEventListener("touchstart",event=>{
      touchStart=null;
      if(event.touches.length!==1||isScrollControl(event.target))return;
      const touch=event.touches[0];
      touchStart={x:touch.clientX,y:touch.clientY,target:event.target,
        up:!hasScrollRoom(event.target,-1),down:!hasScrollRoom(event.target,1)};
    },{passive:true});
    window.addEventListener("touchcancel",()=>{touchStart=null;},{passive:true});
    window.addEventListener("touchend",event=>{
      const start=touchStart;touchStart=null;
      if(!start||event.touches.length||!event.changedTouches.length||isScrollControl(start.target))return;
      const touch=event.changedTouches[0],dy=start.y-touch.clientY,dx=start.x-touch.clientX;
      if(Math.abs(dy)<65||Math.abs(dy)<Math.abs(dx)*1.35)return;
      const direction=Math.sign(dy);
      if(canStep(direction)&&(direction>0?start.down:start.up)&&!hasScrollRoom(start.target,direction)){
        step(direction);
      }
    },{passive:true});

    // Page Up/Down use the same boundary rules for keyboard navigation.
    window.addEventListener("keydown",event=>{
      if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
        isScrollControl(event.target)||event.target?.closest?.("button,a"))return;
      const direction=event.key==="PageDown"?1:event.key==="PageUp"?-1:0;
      if(direction&&!event.repeat&&canStep(direction)&&!hasScrollRoom(event.target,direction)&&step(direction))event.preventDefault();
    });
  }

  // The home navigation runs through the visible projects, followed by About me.
  const homeIndex=()=>aboutActive?visibleProjects.length:visibleProjects.indexOf(active);
  const canStepHome=direction=>!mobileProjectQuery.matches&&homeIndex()+direction>=0&&homeIndex()+direction<=visibleProjects.length;
  installHomeScrollNavigation(canStepHome,direction=>{
    if(!canStepHome(direction))return false;
    const nextIndex=homeIndex()+direction;
    if(nextIndex===visibleProjects.length)aboutButton.click();
    else homeItems[nextIndex].button.click();
    if(window.scrollY>0)window.scrollTo({top:0,behavior:"auto"});
    return true;
  },{allowLoopPreview:true});
  // END HOME SCROLL NAVIGATION
  function homeSidebarControls(){
    const controls=[];
    homeItems.forEach(item=>{
      controls.push(item.button);
      if(!aboutActive&&item.project.id===active.id){
        const cta=item.linkWrap.querySelector("a");
        if(cta)controls.push(cta);
      }
    });
    controls.push(aboutButton,...document.querySelectorAll(".home-sidebar .contact a"));
    return controls;
  }
  installSidebarArrowNavigation(direction=>{
    const controls=homeSidebarControls();
    const focused=document.activeElement;
    const fallback=aboutActive?aboutButton:homeItems[visibleProjects.indexOf(active)]?.button;
    const current=controls.includes(focused)?focused:fallback;
    const next=controls[controls.indexOf(current)+direction];
    if(!next)return false;
    // Project titles and About me preview immediately; external/navigation links
    // only receive focus until the user presses Enter.
    if(next===aboutButton||homeItems.some(item=>item.button===next))next.click();
    focusSidebarControl(next);
    return true;
  },focused=>{
    const item=homeItems.find(item=>item.button===focused);
    if(item&&item.project.id===active.id&&!aboutActive){
      const cta=item.linkWrap.querySelector("a");
      if(cta){cta.click();return true;}
    }
    if(homeSidebarControls().includes(focused)){focused.click();return true;}
    if((focused===document.body||focused===document.documentElement)&&!aboutActive){
      const cta=homeItems[visibleProjects.indexOf(active)]?.linkWrap.querySelector("a");
      if(cta){cta.click();return true;}
    }
    return false;
  });
}else{
  const list=document.querySelector("#sections");
  const intro=document.querySelector("#caseIntro");
  const select=document.querySelector("#sectionSelect");
  const mobileLead=document.querySelector("#mobileLead");
  const sectionContent=document.querySelector("#sectionContent");
  const chooser=document.querySelector("#mediaChooser");
  caption.hidden=true;
  document.title=active.title+" — Benjamin Kim";
  document.querySelector("#back").href=homeLink(active.id);
  document.querySelector("#nextProject").href=caseLink(visibleProjects[(visibleProjects.indexOf(active)+1)%visibleProjects.length].id);
  const previousProjectLink=document.querySelector("#previousProject");
  if(previousProjectLink){
    const previousIndex=(visibleProjects.indexOf(active)-1+visibleProjects.length)%visibleProjects.length;
    previousProjectLink.href=caseLink(visibleProjects[previousIndex].id);
  }
  const role=active.page ? caseSections[0].meta || active.role : active.summary[0] || active.role;
  const introCopy=[active.title];
  introCopy.push(role);
  const summarySection=active.sections.find(s=>s.slug==="summary");
  const overview=active.page ? active.summary[0] : summarySection?.sidebarSummary||summarySection?.lead;
  paragraphs(intro,introCopy);
  if(overview)intro.append(make("p",overview,"overview-copy"));
  select.replaceChildren(...caseSections.map((s,i)=>{
    const option=make("option",s.slug==="opening"&&!active.scanSummary?"Select a section":s.title);
        option.value=String(i);
        if(s.slug==="opening"&&!active.scanSummary){option.hidden=true;option.disabled=true;}
        return option;
  }));

  const continuous=Boolean(active.page);
  const navItems=caseSections.map((item,i)=>{
    const li=make("li"),button=make("button",item.title);
        if(item.slug==="opening"&&!active.scanSummary)li.style.display="none";
    button.type="button";
    button.addEventListener("click",()=>{if(continuous||i!==currentSection)selectSection(i);});
    if(continuous){
      button.setAttribute("aria-controls",item.slug);
      li.append(button);list.append(li);
      return {li,button};
    }
    const expansion=make("div",undefined,"section-expansion");
    const inner=make("div",undefined,"section-expansion-inner");
    const summary=make("p",item.sidebarSummary||item.lead,"section-detail");
    expansion.id="section-summary-"+i;
    button.setAttribute("aria-controls",expansion.id);
    inner.append(summary);expansion.append(inner);li.append(button,expansion);list.append(li);
    return {li,button,expansion};
  });
  function selectSection(i, animate=true) {
    if(continuous){
      panels[i].scrollIntoView({block:"start",behavior:animate && !motion.matches ? "smooth" : "instant"});
      syncSection();
      return;
    }
    currentSection=i;currentMedia=0;
    history.replaceState({},"",caseLink(active.id)+"&section="+encodeURIComponent(caseSections[i].slug));
    renderSection();
    if(window.scrollY>0)window.scrollTo({top:0,behavior:"auto"});
  }
  function designMedia(index=0) {
    return active.sections.find(s=>s.slug==="design")?.media[index]||active.preview;
  }
  // For text-only sections, retain relevant original product imagery. Evidence
  // tables and diagrams replace the image when they are the section's visual.
  const related={
    soventure:{outcome:1,reflection:3},
    traverse:{learning:3,reflection:2},
    cureatr:{learning:0,outcome:0,reflection:0}
  };
  function mediaList(section) {
    if(section.slug==="chapter-1"&&active.hero)return [active.hero,...section.media];
    if(section.slug==="design"&&summarySection&&active.hero&&!section.media.some(m=>m.src===active.hero.src)){
      return [...section.media,active.hero];
    }
    if(section.media.length)return section.media;

    if(section.evidenceHtml?.trim())return [];
    const relatedIndex=related[active.id]?.[section.slug];
    return [relatedIndex!==undefined?designMedia(relatedIndex):active.preview].filter(Boolean);
  }
  function displaySlide(section,media) {
    const selected=media[currentMedia];
    showMedia(selected,active.shape,true);
    chooser.hidden=media.length<2;
    chooser.replaceChildren(...media.map((item,i)=>{
      const button=make("button",undefined,"media-choice");
      button.type="button";button.setAttribute("aria-pressed",String(i===currentMedia));
      const thumb=make("img");thumb.alt="";thumb.src=item.kind==="video"?item.poster:item.src;thumb.loading="lazy";
      button.append(thumb,make("span",item.title||"Visual "+(i+1)));
      button.addEventListener("click",()=>{
        if(currentMedia===i)return;
        currentMedia=i;displaySlide(section,media);chooser.querySelectorAll("button")[i].focus({preventScroll:true});
      });
      return button;
    }));
  }
  function updateNavigation() {
    const section=caseSections[currentSection];
    navItems.forEach(({li,button,expansion},i)=>{
      const selected=i===currentSection;
      li.classList.toggle("active",selected);
      if(continuous){
        if(selected)button.setAttribute("aria-current","location");
        else button.removeAttribute("aria-current");
        return;
      }
      button.setAttribute("aria-pressed",String(selected));
      button.setAttribute("aria-expanded",String(selected));
      expansion.inert=!selected;expansion.setAttribute("aria-hidden",String(!selected));
    });
    select.value=String(currentSection);mobileLead.textContent=section.sidebarSummary||section.lead||"";
  }
  function renderSection() {
    updateNavigation();
    const section=caseSections[currentSection];
    const media=mediaList(section);
    stage.classList.toggle("reading-mode",media.length===0);
    stage.classList.toggle("has-gallery",media.length>1);
    stage.classList.toggle("has-evidence",Boolean(section.evidenceHtml?.trim()));
    displaySlide(section,media);
    // Only actual figures, tables, and diagrams remain in the image panel.
    sectionContent.innerHTML=section.evidenceHtml||"";
    sectionContent.hidden=!sectionContent.textContent.trim()&&!sectionContent.querySelector("img");
    reveal(sectionContent);
  }
  const panels=[];

  function syncSection(){
    const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
    const threshold=Math.max(80,innerHeight*0.25);
    const index=atEnd ? panels.length-1 : Math.max(0,panels.findLastIndex(
      panel=>panel.getBoundingClientRect().top<=threshold
    ));
    if(index===currentSection)return;
    currentSection=index;
    updateNavigation();
    const url=new URL(location.href);
    url.searchParams.set("section",caseSections[index].slug);
    history.replaceState(history.state,"",url);
  }
  function confidenceChart(ratings){
    const table=make("table",undefined,"confidence-chart");
    table.append(make("caption","Confidence in policy choice · Travelers out of 11"));
    const head=table.createTHead().insertRow();
    for(const label of ["Rating","Quote form","Conversation"]){
      const th=make("th",label);th.scope="col";head.append(th);
    }
    const body=table.createTBody();
    for(const [label,...values] of ratings){
      const row=body.insertRow(),th=make("th",label);
      th.scope="row";row.append(th);
      for(const count of values){
        const cell=row.insertCell();
        cell.textContent=String(count);
        cell.style.setProperty("--bar",count/11*100+"%");
      }
    }
    return table;
  }
  function renderStoryPanel(panel,section){
    /* soventure-continuous-story-v2 */
    if (active.id === "soventure" && section.soventureStory === true) {
      panel.classList.add("soventure-panel");
      if (section.slug === "opening") {
        const preview = projectPreview(active);
        const demo = preview && preview.kind === "video" ? preview : active.hero;
        panel.append(getMedia(demo, active.shape));
        return;
      }
      panel.append(make("h2", section.title));
      const story = make("div", undefined, "soventure-story");
      story.innerHTML = section.evidenceHtml || "";
      for (const slot of story.querySelectorAll("[data-soventure-media]")) {
        const media = section.media[Number(slot.dataset.soventureMedia)];
        if (media) slot.append(getMedia(media, "wide", true));
      }
      
      const content = story.querySelector(".chapter-content") || story;

      for (const todo of content.querySelectorAll(".soventure-todo")) {
        todo.className = "study-todo";
      }

      const result = content.querySelector(".soventure-primary-result");
      if (result) {
        const stats = make("div", undefined, "study-stats");
        result.replaceWith(stats);
        stats.append(result);
      }

      panel.append(...content.childNodes);

      return;
    }

    if(section.slug==="opening"){
      panel.append(getMedia(projectPreview(active),active.shape));
      return;
    }
    panel.append(make("h2",section.title));
    if(section.text)for(const paragraph of (Array.isArray(section.text)?section.text:[section.text]))panel.append(make("p",paragraph));
    if(section.slug==="problem"){
      for(const todo of section.todos||[])panel.append(make("p","TODO — "+todo,"study-todo"));
    }else if(section.steps){
      const flow=make("ol",undefined,"study-flow");
      flow.append(...section.steps.map(step=>make("li",step)));
      panel.append(flow);
      if(section.quote)panel.append(make("p","Assistant response to a question about backcountry skiing without a guide","study-meta"),
        make("blockquote",section.quote));
    }
    if(section.workflow){
      const workflow=make("div",undefined,"study-workflow");
      workflow.append(make("p",section.workflow.join(" → ")));
      for(const [title,description] of section.branches){
        const branch=make("p");
        branch.append(make("strong",title),description);
        workflow.append(branch);
      }
      panel.append(workflow);
    }
    if(section.moments){
      for(const moment of section.moments){
        const figure=make("figure"),screens=make("div",undefined,"study-screens");
        if(moment.keyEvidence)figure.classList.add("study-key-evidence");
        for(const item of moment.images){
          const link=getMedia(item,item.width>item.height ? "wide" : active.shape,true);
          const image=link.tagName==="VIDEO" ? link : link.querySelector("img");
          [image.width,image.height]=item.width ? [item.width,item.height] :
            active.shape==="phone" ? [420,860] : [2048,1365];
          screens.append(link);
        }
        const caption=make("figcaption");
        if(moment.title)caption.append(make("h3",moment.title));
        caption.append(make("p",moment.caption));
        figure.append(caption,screens);
        panel.append(figure);
      }
    }
    if(section.stats){
      const stats=make("div",undefined,"study-stats");
      for(const [value,label] of section.stats){
        const stat=make("p");stat.append(make("strong",value),label);stats.append(stat);
      }
      panel.append(stats);
      if(section.ratings)panel.append(confidenceChart(section.ratings));
      if(section.method){
        const method=make("p");method.append(make("strong","Method. "),section.method);
        panel.append(method);
      }

    }
    if(section.detail)panel.append(make("p",section.detail));
    if(section.closing)panel.append(make("p",section.closing));
    if(section.sources){
      for(const [text,label,url] of section.sources){
        const note=make("p",text+" "),link=make("a",label);
        link.href=url;link.target="_blank";link.rel="noopener";
        note.append(link);panel.append(note);
      }
    }
    if(section.evaluation){
      for(const [heading,items] of [["How I’d evaluate recommendations",section.evaluation],["What I’d test next",section.tests]]){
        const list=make("ul");
        list.append(...items.map(item=>make("li",item)));
        panel.append(make("h3",heading),list);
      }
    }
    if(section.partnership){
      const link=make("a","Read the partnership announcement ↗");
      link.href=section.partnership;link.target="_blank";link.rel="noopener";
      const note=make("p","In September 2021, LifeSci Partners announced a partnership to offer FirstThought’s expert network across its advisory and consulting businesses. ");
      note.append(link);panel.append(note);
    }
  }
  function fitPhoneScreens(){
    const nav=select.closest(".case-nav");
    const observer=new ResizeObserver(entries=>{
      for(const {target} of entries){
        if(target===nav){
          const height=getComputedStyle(nav).position==="sticky" ? nav.offsetHeight : 0;
          stage.style.setProperty("--nav-height",height+"px");
        }else{
          target.parentElement.style.setProperty("--caption-height",target.offsetHeight+"px");
        }
      }
    });
    observer.observe(nav);
    for(const caption of stage.querySelectorAll("figure:has(img.phone,video.phone) figcaption")){
      observer.observe(caption);
    }
  }
  // BEGIN DESIGN SECTION CAROUSELS V3
  function installDesignCarousels(panel){
    // Only combine consecutive screenshot figures, retaining prose, headings,
    // evidence and separately explained standalone visuals in their original order.
    const figures=Array.from(panel.children);
    const groups=[];
    let run=[];
    for(const child of figures){
      const screens=child.tagName==="FIGURE"&&child.querySelector(":scope > .study-screens");
      if(screens&&screens.children.length&&!child.classList.contains("study-key-evidence")){
        run.push(child);
      }else if(run.length){
        groups.push(run);
        run=[];
      }
    }
    if(run.length)groups.push(run);

    for(const group of groups){
      const count=group.reduce((sum,figure)=>sum+figure.querySelector(":scope > .study-screens").children.length,0);
      if(count<2)continue;

      const carousel=make("div",undefined,"design-carousel");
      carousel.setAttribute("role","region");
      carousel.setAttribute("aria-roledescription","carousel");
      carousel.setAttribute("aria-label","Design visuals");
      carousel.tabIndex=0;
      const controls=make("div",undefined,"design-carousel-dots");
      controls.setAttribute("role","group");
      controls.setAttribute("aria-label","Select visual");
      const viewport=make("div",undefined,"design-carousel-viewport");
      carousel.append(viewport,controls);
      group[0].before(carousel);

      // Move the original media elements, preserving click-to-enlarge and
      // playback event listeners. Split multi-image moments into individual slides.
      const slides=[];
      for(const figure of group){
        const screens=figure.querySelector(":scope > .study-screens");
        const items=Array.from(screens.children);
        for(let i=0;i<items.length;i++){
          let slide=figure,slot=screens;
          if(i>0){
            slide=figure.cloneNode(false);
            slide.removeAttribute("id");
            slot=screens.cloneNode(false);
            slot.removeAttribute("id");
            for(const child of figure.children){
              slide.append(child===screens?slot:child.cloneNode(true));
            }
            slot.append(items[i]);
          }
          slide.classList.add("design-carousel-slide");
          slide.setAttribute("role","group");
          slide.setAttribute("aria-roledescription","slide");
          slides.push(slide);
          viewport.append(slide);
        }
        screens.replaceChildren(items[0]);
      }

      const dots=slides.map((slide,i)=>{
        const dot=make("button",undefined,"design-carousel-dot");
        dot.type="button";
        dot.setAttribute("aria-label","Show visual "+(i+1)+" of "+slides.length);
        dot.setAttribute("aria-pressed",String(i===0));
        dot.addEventListener("click",()=>goTo(i));
        controls.append(dot);
        return dot;
      });
      const autoplay=new Map();
      slides.forEach((slide,i)=>{
        slide.setAttribute("aria-label",(i+1)+" of "+slides.length);
        for(const video of slide.querySelectorAll("video")){
          autoplay.set(video,video.autoplay);
          video.autoplay=false;
          if(i!==0)video.pause();
        }
      });
      let current=-1;
      let trackWidth=0;
      let scrollFrame=0;
      function setActive(index){
        if(index<0||index>=slides.length||index===current)return;
        // Preserve keyboard focus before making the outgoing visual inert.
        if(current>=0&&slides[current].contains(document.activeElement)){
          carousel.focus({preventScroll:true});
        }
        current=index;
        slides.forEach((slide,i)=>{
          const selected=i===current;
          // Keep every slide in the horizontal layout. Inert slides remain
          // scrollable but cannot be accidentally activated off-screen.
          slide.inert=!selected;
          slide.setAttribute("aria-hidden",String(!selected));
          for(const video of slide.querySelectorAll("video")){
            if(video.dataset.caseAutoplay==="true"){
              if(!selected){video.autoplay=false;video.pause();}
              video.dispatchEvent(new Event("case-video-visibility"));
              continue;
            }
            const shouldAuto=selected&&autoplay.get(video)&&!motion.matches;
            video.autoplay=Boolean(shouldAuto);
            if(!selected)video.pause();
            else if(shouldAuto)video.play().catch(()=>{});
          }
        });
        dots.forEach((dot,i)=>{
          dot.setAttribute("aria-pressed",String(i===current));
          if(i===current)dot.setAttribute("aria-current","true");
          else dot.removeAttribute("aria-current");
        });
      }
      function syncFromScroll(){
        scrollFrame=0;
        const width=viewport.clientWidth;
        if(width<1)return;
        const nearest=Math.min(slides.length-1,Math.max(0,Math.round(viewport.scrollLeft/width)));
        setActive(nearest);
      }
      function requestSync(){
        if(!scrollFrame)scrollFrame=requestAnimationFrame(syncFromScroll);
      }
      function goTo(index){
        if(index<0||index>=slides.length)return;
        const width=viewport.clientWidth;
        if(width<1)return;
        if(typeof viewport.scrollTo==="function"){
          viewport.scrollTo({left:index*width,behavior:motion.matches?"instant":"smooth"});
        }else{
          viewport.scrollLeft=index*width;
        }
        requestSync();
      }
      // Native trackpad, touch, scrollbar and horizontal-wheel scrolling.
      // Determine the current slide from the actual scroll position.
      viewport.addEventListener("scroll",requestSync,{passive:true});
      viewport.addEventListener("scrollend",syncFromScroll,{passive:true});
      carousel.addEventListener("keydown",event=>{
        if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
           event.target?.closest?.("video,input,select,textarea,[contenteditable]"))return;
        const delta=event.key==="ArrowLeft"?-1:event.key==="ArrowRight"?1:0;
        if(!delta)return;
        event.preventDefault();
        event.stopPropagation();
        const focused=dots.indexOf(event.target);
        const target=Math.min(slides.length-1,Math.max(0,(focused>=0?focused:current)+delta));
        goTo(target);
        if(focused>=0)dots[target].focus({preventScroll:true});
      });
      setActive(0);
      function resizeTrack(){
        const width=viewport.clientWidth;
        if(width<1||width===trackWidth)return;
        trackWidth=width;
        // Retain the current slide when the browser/viewport is resized.
        viewport.scrollLeft=Math.max(0,current)*width;
        requestSync();
      }
      resizeTrack();
      if(typeof ResizeObserver==="function")new ResizeObserver(resizeTrack).observe(viewport);
      else window.addEventListener("resize",resizeTrack,{passive:true});
    }
  }
  // Set carousel media height from the actual opening image or video.
  function matchDesignMediaToOpening(){
    if(!stage.querySelector(".design-carousel"))return;
    const opening=panels.find(panel=>panel.id==="opening")||panels[0];
    const reference=opening?.querySelector("img,video");
    if(!reference)return;
    let previous=0;
    const update=()=>{
      const height=reference.getBoundingClientRect().height;
      if(!Number.isFinite(height)||height<1||Math.abs(height-previous)<.5)return;
      previous=height;
      stage.style.setProperty("--design-carousel-media-height",height+"px");
    };
    update();
    reference.addEventListener("load",update);
    reference.addEventListener("loadedmetadata",update);
    if(typeof ResizeObserver==="function")new ResizeObserver(update).observe(reference);
    window.addEventListener("resize",update,{passive:true});
  }
  // END DESIGN SECTION CAROUSELS V3
  function renderContinuous(){
    stage.closest(".case-layout").classList.add("continuous","study-"+active.shape);
    stage.replaceChildren();
    for(const section of caseSections){
      const panel=make("section",undefined,"case-panel");
      panel.id=section.slug;
      panel.setAttribute("aria-label",section.title);
      renderStoryPanel(panel,section);
      // BEGIN CASE STUDY SCAN REVIEW
      if(section.slug==="opening"&&active.scanSummary){
        const summary=make("dl",undefined,"study-scan-summary");
        summary.setAttribute("aria-label","Case study overview");
        for(const [label,copy] of Object.entries(active.scanSummary)){
          const item=make("div");
          item.append(make("dt",label),make("dd",copy));
          summary.append(item);
        }
        panel.append(summary);
      }
      // END CASE STUDY SCAN REVIEW
      if(section.slug==="design")installDesignCarousels(panel);
      panels.push(panel);
      stage.append(panel);
    }
    matchDesignMediaToOpening();
    updateNavigation();
    if(active.shape==="phone")fitPhoneScreens();
    if(requestedSection>0)selectSection(requestedSection,false);
    window.addEventListener("scroll",syncSection,{passive:true});
    window.addEventListener("resize",syncSection);
    new ResizeObserver(syncSection).observe(stage);
  }

  function enableSectionGestures(){
    // Advance by section on vertical scroll gestures, without intercepting
    // native scrolling inside long evidence panels or the image dialog.
    const canChangeSection=direction=>currentSection+direction>=0&&currentSection+direction<caseSections.length;
    const isScrollControl=target=>imageDialog?.open||target?.closest?.("select,input,textarea,[contenteditable],video,dialog");
    function hasScrollRoom(target,direction) {
      const root=document.scrollingElement;
      const room=el=>direction>0
        ?el.scrollHeight-el.clientHeight-el.scrollTop>3
        :el.scrollTop>3;
      for(let node=target instanceof Element?target:null;node&&node!==root&&node!==document.body;node=node.parentElement){
        if(/auto|scroll|overlay/.test(getComputedStyle(node).overflowY)&&room(node))return true;
      }
      return Boolean(root&&room(root));
    }
    function stepSection(direction) {
      if(!canChangeSection(direction))return false;
      selectSection(currentSection+direction);
      return true;
    }
    let lastWheel=-Infinity,wheelDirection=0,wheelDistance=0,wheelConsumed=false;
    window.addEventListener("wheel",event=>{
      if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||isScrollControl(event.target)||
        Math.abs(event.deltaY)<=Math.abs(event.deltaX)||!event.deltaY)return;
      const now=performance.now(),direction=Math.sign(event.deltaY);
      // A single trackpad fling, including its inertial tail, must move at most one section.
      if(now-lastWheel>220||direction!==wheelDirection){
        wheelDistance=0;wheelConsumed=false;wheelDirection=direction;
      }
      lastWheel=now;
      if(wheelConsumed){if(event.cancelable)event.preventDefault();return;}
      if(hasScrollRoom(event.target,direction)||!canChangeSection(direction)){wheelDistance=0;return;}
      if(!event.cancelable)return;
      event.preventDefault();
      const unit=event.deltaMode===1?16:event.deltaMode===2?window.innerHeight:1;
      wheelDistance+=Math.abs(event.deltaY)*unit;
      if(wheelDistance>=48&&stepSection(direction)){
        wheelDistance=0;wheelConsumed=true;
      }
    },{passive:false});

    // Touch gestures only advance if the swipe began and ended at the relevant
    // scroll boundary; ordinary swipes through tall content retain native behavior.
    let touchStart=null;
    window.addEventListener("touchstart",event=>{
      touchStart=null;
      if(event.touches.length!==1||isScrollControl(event.target))return;
      const touch=event.touches[0];
      touchStart={x:touch.clientX,y:touch.clientY,target:event.target,
        up:!hasScrollRoom(event.target,-1),down:!hasScrollRoom(event.target,1)};
    },{passive:true});
    window.addEventListener("touchcancel",()=>{touchStart=null;},{passive:true});
    window.addEventListener("touchend",event=>{
      const start=touchStart;touchStart=null;
      if(!start||event.touches.length||!event.changedTouches.length||isScrollControl(start.target))return;
      const touch=event.changedTouches[0],dy=start.y-touch.clientY,dx=start.x-touch.clientX;
      if(Math.abs(dy)<65||Math.abs(dy)<Math.abs(dx)*1.35)return;
      const direction=Math.sign(dy);
      if((direction>0?start.down:start.up)&&!hasScrollRoom(start.target,direction)){
        stepSection(direction);
      }
    },{passive:true});

    // Page Up/Down use the same boundary rules for keyboard navigation.
    window.addEventListener("keydown",event=>{
      if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
        isScrollControl(event.target)||event.target?.closest?.("button,a"))return;
      const direction=event.key==="PageDown"?1:event.key==="PageUp"?-1:0;
      if(direction&&!event.repeat&&!hasScrollRoom(event.target,direction)&&stepSection(direction))event.preventDefault();
    });
  }
  const caseSidebarControls=[
    ...navItems.filter((item,i)=>caseSections[i].slug!=="opening").map(item=>item.button),
    document.querySelector("#back"),
    document.querySelector("#previousProject"),
    document.querySelector("#nextProject")
  ].filter(Boolean);
  installSidebarArrowNavigation(direction=>{
    const focused=document.activeElement;
    let index=caseSidebarControls.indexOf(focused);
    if(index<0){
      index=caseSidebarControls.indexOf(navItems[currentSection]?.button);
      // ArrowDown from the unlisted opening panel selects the first numbered section.
      if(index<0)index=-1;
    }
    const next=caseSidebarControls[index+direction];
    if(!next)return false;
    const sectionIndex=navItems.findIndex(item=>item.button===next);
    if(sectionIndex>=0)selectSection(sectionIndex);
    focusSidebarControl(next);
    return true;
  },focused=>{
    if(caseSidebarControls.includes(focused)){focused.click();return true;}
    return false;
  });
  select.addEventListener("change",()=>selectSection(Number(select.value)));
  if(query.get("section")==="summary"&&summarySection){
    history.replaceState({},"",caseLink(active.id)+"&section="+encodeURIComponent(caseSections[currentSection].slug));
  }
  if(continuous)renderContinuous();
  else {enableSectionGestures();renderSection();}
}
