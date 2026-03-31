import React from 'react';

export default function Rights() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[#1a1a2e] py-16 text-center">
        <div className="container">
          <h1 className="text-4xl font-bold text-white mb-3">CopyRights Policy</h1>
          <p className="text-gray-400">Andromeda Publishing and Academic Services</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container max-w-4xl flex flex-col gap-8">
          {[
            {
              icon: 'fas fa-copyright',
              title: 'Copyright for ACP',
              body: (
                <>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    All books, conference proceedings, academic service materials, and digital content published by Andromeda Publishing and Academic Services (ACP) are protected under applicable international copyright laws.
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Unless otherwise explicitly stated, all rights are reserved by ACP. No part of any publication may be reproduced, stored in a retrieval system, transmitted, or distributed in any form or by any means—electronic, mechanical, photocopying, recording, or otherwise—without prior written permission from ACP.
                  </p>
                  <ul className="space-y-2">
                    {[
                      '© All rights reserved unless otherwise specified.',
                      'Reproduction or redistribution requires formal authorization.',
                      'Authors retain moral rights to their work.',
                      'Commercial use is strictly prohibited without written consent.',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <i className="fas fa-check-circle text-[#750000] mt-0.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </>
              ),
            },
            {
              icon: 'fas fa-book-open',
              title: 'Copyright for Journals',
              body: (
                <>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Articles published in Andromeda Journals follow an open-access publishing model and are licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    Submission of a manuscript and its publication in Andromeda Journals implies acceptance of the CC BY 4.0 license. Under this license, authors retain full copyright of their work.
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    The license permits unrestricted use, distribution, and reproduction in any medium, provided that proper credit is given to the original author(s) and the source of publication.
                  </p>
                  <ul className="space-y-2">
                    {[
                      'Authors retain copyright of their articles.',
                      'Articles are distributed under the Creative Commons CC BY 4.0 license.',
                      'Proper citation and attribution are mandatory for reuse.',
                      'Reuse is permitted for both commercial and non-commercial purposes.',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <i className="fas fa-check-circle text-[#750000] mt-0.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </>
              ),
            },
          ].map(card => (
            <div key={card.title} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a2e] mb-5 flex items-center gap-3">
                <i className={`${card.icon} text-[#750000]`} />{card.title}
              </h2>
              {card.body}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
