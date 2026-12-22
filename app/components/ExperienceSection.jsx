"use client";

import React from "react";
import Image from "next/image";

const ExperienceSection = () => {
  return (
    <section id="experience" className="mt-24">
      <div className="h-full">
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full space-y-12">
          <div className="flex flex-row text-6xl font-bold pb-2">
            <h2 className="bg-clip-text text-transparent bg-gradient-to-r from-[#a2d6e5] to-[#bdb8b8]">
              Experience
            </h2>
          </div>

          <div className="flex flex-row space-x-10">
            <div className="mr-6">
              <Image
                src="/images/varsityBrandLogo.png"
                className="rounded-full"
                width={600}
                height={600}
                alt="Varisty Brands Logo"
              />
            </div>
            <div className="space-y-2 my-2 text-md bg-clip-text text-transparent bg-gradient-to-r from-[#a2d6e5] to-[#bdb8b8]">
              <h6>
                <b>Varisty Brands - Software Developer II</b>
              </h6>

              <h6>September 2026 - Present</h6>

              <ul className="list-disc pl-5 text-white space-y-2">
                <li>
                  Integrated Amazon Bedrock into SuperAgent, an internal AI
                  assistant for sales representatives, using LangChain, the
                  OpenAI Responses API, and HTTPX to add configurable model
                  selection across multiple agents while preserving
                  tool-calling, streaming, and error handling for a 400-user BSN
                  pilot.
                </li>

                <li>
                  Built Datadog monitoring and distributed tracing for
                  SuperAgent and its delegated agents by developing custom
                  OpenTelemetry instrumentation to track model requests, tool
                  executions, and agent handoffs across services, deploying
                  configurations across four environments, creating eight
                  dashboards, and integrating four automated AI quality
                  evaluators.
                </li>

                <li>
                  Designed and developed a Python-based order validation agent
                  using AWS AgentCore and SAP, building a modular rule engine
                  designed to support nine independent checker agents, beginning
                  with duplicate order detection, implementing five-minute
                  polling, S3-based processing tracking, and configurable
                  matching rules to address an opportunity to flag 2,100
                  potential duplicate orders annually.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-row space-x-10">
            <div className="space-y-2 my-2 text-md bg-clip-text text-transparent bg-gradient-to-r from-[#a2d6e5] to-[#bdb8b8]">
              <h6>
                <b>Paycom - Software Developer II</b>
              </h6>

              <h6>January 2025 - June 2026</h6>

              <ul className="list-disc pl-5 text-white space-y-2">
                <li>
                  Modernized Marketing Inbound Forms 2.0, rebuilding a legacy
                  internal CRM application across the frontend and backend and
                  delivering the redesigned application to production for Sales
                  and Marketing teams.
                </li>

                <li>
                  Built React-based interfaces, REST APIs, workflow automation,
                  and reusable backend services while collaborating directly
                  with stakeholders to translate business requirements into
                  production-ready features.
                </li>

                <li>
                  Integrated Salesloft and LinkedIn with internal CRM systems,
                  developing API integrations, database queries, and UI
                  components to centralize lead and team activity.
                </li>

                <li>
                  Optimized complex SQL queries spanning 20+ table joins and
                  hundreds of thousands of records by redesigning joins, adding
                  targeted indexes, and introducing subqueries, reducing
                  production page load times from several minutes to under 5
                  seconds.
                </li>

                <li>
                  Redesigned third-party data relationships to handle changing
                  external identifiers, resolving integration failures and
                  reducing affected query execution times from several minutes
                  to approximately 5–7 seconds.
                </li>

                <li>
                  Contributed to an AI-assisted feature flag removal solution
                  that identified and safely removed targeted feature flag code
                  across a large production codebase, automating a previously
                  manual code-maintenance process.
                </li>
              </ul>
            </div>

            <div className="mr-6">
              <Image
                src="/images/paycomLogo.png"
                className="rounded-full"
                width={500}
                height={500}
                alt="Paycom Logo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
