// A tiny page used by the build test: it only loads the content, so the build has to follow every import.
import content from 'virtual:content';

window.content = content;
